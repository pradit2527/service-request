"use server";

import { Prisma } from "@prisma/client";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";
import type { ActionState } from "@/lib/action-state";
import { writeAudit } from "@/lib/audit";
import { requireSystemManager, type CurrentUser } from "@/lib/dal";
import { db } from "@/lib/db";
import type { Translate } from "@/lib/i18n";
import { getI18n } from "@/lib/i18n-server";
import { isAdmin } from "@/lib/permissions";
import { REQUEST_CATEGORIES } from "@/lib/request-types";
import {
  ICON_PROBLEM_LABEL,
  fieldProblems,
  iconProblem,
  isServiceTypeColor,
  isServiceTypeKey,
  storedFieldsSchema,
  suggestKey,
} from "@/lib/service-types";
import { SLA_TIERS } from "@/lib/sla";

// Service types are part of the catalogue everybody files requests from, so only administrators change them.

async function requireAdmin(): Promise<CurrentUser | null> {
  const actor = await requireSystemManager();
  return isAdmin(actor) ? actor : null;
}

function notAllowed(t: Translate) {
  return t("เฉพาะผู้ดูแลระบบเท่านั้น", "ສະເພາະຜູ້ດູແລລະບົບເທົ່ານັ້ນ", "Administrators only");
}

function notFound(t: Translate) {
  return t("ไม่พบประเภทบริการนี้", "ບໍ່ພົບປະເພດບໍລິການນີ້", "Service type not found");
}

function checkInput(t: Translate) {
  return t("กรุณาตรวจสอบข้อมูลที่กรอกอีกครั้ง", "ກະລຸນາກວດສອບຂໍ້ມູນທີ່ກອກອີກຄັ້ງ", "Please check the information you entered");
}

function revalidateCatalog(id?: string) {
  revalidatePath("/requests/new");
  revalidatePath("/admin/service-types");
  if (id) revalidatePath(`/admin/service-types/${id}`);
}

const CATEGORY_KEYS: readonly string[] = REQUEST_CATEGORIES.map((category) => category.key);

function schema(t: Translate) {
  const text = (max: number, what: string) =>
    z
      .string()
      .trim()
      .min(1, { error: t(`กรุณากรอก${what}`, `ກະລຸນາກອກ${what}`, `Please enter the ${what}`) })
      .max(max, { error: t(`${what}ยาวเกิน ${max} ตัวอักษร`, `${what}ຍາວເກີນ ${max} ຕົວອັກສອນ`, `The ${what} must be ${max} characters or fewer`) });
  return z.object({
    id: z.string(),
    key: z.string().trim().toLowerCase(),
    categoryKey: z.string().refine((v) => CATEGORY_KEYS.includes(v), { error: t("กรุณาเลือกกลุ่ม", "ກະລຸນາເລືອກກຸ່ມ", "Please select a group") }),
    nameTh: text(100, t("ชื่อ (ไทย)", "ຊື່ (ໄທ)", "Thai name")),
    nameLo: text(100, t("ชื่อ (ลาว)", "ຊື່ (ລາວ)", "Lao name")),
    nameEn: text(100, t("ชื่อ (อังกฤษ)", "ຊື່ (ອັງກິດ)", "English name")),
    descTh: text(300, t("คำอธิบาย (ไทย)", "ຄຳອະທິບາຍ (ໄທ)", "Thai description")),
    descLo: text(300, t("คำอธิบาย (ลาว)", "ຄຳອະທິບາຍ (ລາວ)", "Lao description")),
    descEn: text(300, t("คำอธิบาย (อังกฤษ)", "ຄຳອະທິບາຍ (ອັງກິດ)", "English description")),
    slaTier: z.enum(SLA_TIERS, { error: t("ระดับ SLA ไม่ถูกต้อง", "ລະດັບ SLA ບໍ່ຖືກຕ້ອງ", "Invalid SLA tier") }),
    color: z.string().refine(isServiceTypeColor, { error: t("สีไม่ถูกต้อง", "ສີບໍ່ຖືກຕ້ອງ", "Invalid colour") }),
    sortOrder: z.coerce.number().int().min(0).max(9999).catch(0),
    fields: z.string(),
  });
}

/**
 * Creates or updates a service type. The form sends the type-specific fields as JSON (the editor builds them in
 * the browser) and the icon as a file; "removeIcon" drops the icon that is stored. An empty `id` creates.
 */
export async function saveServiceType(_prev: ActionState, formData: FormData): Promise<ActionState> {
  const { t } = await getI18n();
  const actor = await requireAdmin();
  if (!actor) return { error: notAllowed(t) };

  const parsed = schema(t).safeParse({
    id: formData.get("id") ?? "",
    key: formData.get("key") ?? "",
    categoryKey: formData.get("categoryKey") ?? "",
    nameTh: formData.get("nameTh") ?? "",
    nameLo: formData.get("nameLo") ?? "",
    nameEn: formData.get("nameEn") ?? "",
    descTh: formData.get("descTh") ?? "",
    descLo: formData.get("descLo") ?? "",
    descEn: formData.get("descEn") ?? "",
    slaTier: formData.get("slaTier") ?? "",
    color: formData.get("color") ?? "indigo",
    sortOrder: formData.get("sortOrder") ?? "0",
    fields: formData.get("fields") ?? "[]",
  });
  const fieldErrors: Record<string, string> = {};
  if (!parsed.success) {
    for (const issue of parsed.error.issues) fieldErrors[String(issue.path[0])] ??= issue.message;
    return { error: checkInput(t), fieldErrors };
  }
  const data = parsed.data;

  // The key: typed, or made from the English name when left blank.
  const key = data.key || suggestKey(data.nameEn);
  if (!isServiceTypeKey(key)) {
    fieldErrors.key = t(
      "รหัสต้องเป็นตัวพิมพ์เล็ก a-z ตัวเลข และขีดกลาง ยาว 2–40 ตัว",
      "ລະຫັດຕ້ອງເປັນຕົວພິມນ້ອຍ a-z, ຕົວເລກ ແລະ ຂີດກາງ ຍາວ 2–40 ຕົວ",
      "The key must be 2–40 lowercase letters, digits and dashes",
    );
  }

  // The fields, as JSON from the editor.
  let fieldsJson: unknown = [];
  try {
    fieldsJson = JSON.parse(data.fields);
  } catch {
    fieldsJson = null;
  }
  const fields = storedFieldsSchema.safeParse(fieldsJson);
  if (!fields.success) {
    fieldErrors.fields = t("ช่องข้อมูลไม่ถูกต้อง ตรวจชื่อช่อง (a-z, 0-9, _) และป้ายชื่อทั้งสามภาษา", "ຊ່ອງຂໍ້ມູນບໍ່ຖືກຕ້ອງ ກວດຊື່ຊ່ອງ (a-z, 0-9, _) ແລະ ປ້າຍຊື່ທັງສາມພາສາ", "The fields are invalid: check each name (a-z, 0-9, _) and the labels in all three languages");
  } else {
    for (const problem of fieldProblems(fields.data)) fieldErrors[`field.${problem.index}.${problem.field}`] ??= t(problem.message);
  }

  // The icon, if one was uploaded.
  const icon = formData.get("icon");
  const removeIcon = formData.get("removeIcon") === "on";
  let iconPatch: { iconData: Uint8Array<ArrayBuffer> | null; iconType: string | null } | null = removeIcon ? { iconData: null, iconType: null } : null;
  if (icon instanceof File && icon.size > 0) {
    const problem = iconProblem(icon);
    if (problem) fieldErrors.icon = t(ICON_PROBLEM_LABEL[problem]);
    else iconPatch = { iconData: new Uint8Array(await icon.arrayBuffer()) as Uint8Array<ArrayBuffer>, iconType: icon.type };
  }

  if (Object.keys(fieldErrors).length > 0 || !fields.success) return { error: checkInput(t), fieldErrors };

  const record = {
    key,
    categoryKey: data.categoryKey,
    name: { th: data.nameTh, lo: data.nameLo, en: data.nameEn },
    description: { th: data.descTh, lo: data.descLo, en: data.descEn },
    slaTier: data.slaTier,
    color: data.color,
    sortOrder: data.sortOrder,
    isActive: formData.getAll("isActive").includes("on"),
    fields: fields.data,
    ...(iconPatch ?? {}),
  };

  let id = data.id;
  try {
    if (id) {
      const existing = await db.serviceType.findUnique({ where: { id }, select: { id: true } });
      if (!existing) return { error: notFound(t) };
      await db.$transaction(async (tx) => {
        await tx.serviceType.update({ where: { id }, data: record });
        await writeAudit(tx, actor.id, { action: "SERVICE_TYPE_UPDATED", entity: "SERVICE_TYPE", entityId: id, summary: `${key}: ${data.nameEn}` });
      });
    } else {
      id = await db.$transaction(async (tx) => {
        const created = await tx.serviceType.create({ data: { ...record, createdById: actor.id }, select: { id: true } });
        await writeAudit(tx, actor.id, { action: "SERVICE_TYPE_CREATED", entity: "SERVICE_TYPE", entityId: created.id, summary: `${key}: ${data.nameEn}` });
        return created.id;
      });
    }
  } catch (error) {
    if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P2002") {
      return { error: checkInput(t), fieldErrors: { key: t("รหัสนี้ถูกใช้แล้ว", "ລະຫັດນີ້ຖືກໃຊ້ແລ້ວ", "This key is already taken") } };
    }
    throw error;
  }

  revalidateCatalog(id);
  redirect(`/admin/service-types/${id}?saved=1`);
}

/** Shows or hides a service type on the new-request page. Requests already filed under it are untouched. */
export async function setServiceTypeActive(_prev: ActionState, formData: FormData): Promise<ActionState> {
  const { t } = await getI18n();
  const actor = await requireAdmin();
  if (!actor) return { error: notAllowed(t) };
  const id = String(formData.get("id") ?? "");
  const isActive = formData.get("isActive") === "on";

  const existing = await db.serviceType.findUnique({ where: { id }, select: { key: true } });
  if (!existing) return { error: notFound(t) };
  await db.$transaction(async (tx) => {
    await tx.serviceType.update({ where: { id }, data: { isActive } });
    await writeAudit(tx, actor.id, { action: "SERVICE_TYPE_UPDATED", entity: "SERVICE_TYPE", entityId: id, summary: `${existing.key}: ${isActive ? "shown" : "hidden"}` });
  });
  revalidateCatalog(id);
  return { ok: true };
}

/** Deletes a service type nobody has filed a request under; otherwise it can only be hidden. */
export async function deleteServiceType(_prev: ActionState, formData: FormData): Promise<ActionState> {
  const { t } = await getI18n();
  const actor = await requireAdmin();
  if (!actor) return { error: notAllowed(t) };
  const id = String(formData.get("id") ?? "");

  const existing = await db.serviceType.findUnique({ where: { id }, select: { key: true, _count: { select: { requests: true } } } });
  if (!existing) return { error: notFound(t) };
  if (existing._count.requests > 0) {
    return {
      error: t(
        `ลบไม่ได้ มีคำขอ ${existing._count.requests} รายการใช้ประเภทนี้อยู่ ให้ซ่อนแทน`,
        `ລຶບບໍ່ໄດ້ ມີຄຳຂໍ ${existing._count.requests} ລາຍການໃຊ້ປະເພດນີ້ຢູ່ ໃຫ້ເຊື່ອງແທນ`,
        `Cannot delete: ${existing._count.requests} ${existing._count.requests === 1 ? "request uses" : "requests use"} this type. Hide it instead`,
      ),
    };
  }
  await db.$transaction(async (tx) => {
    await tx.serviceType.delete({ where: { id } });
    await writeAudit(tx, actor.id, { action: "SERVICE_TYPE_DELETED", entity: "SERVICE_TYPE", entityId: id, summary: existing.key });
  });
  revalidateCatalog();
  redirect("/admin/service-types");
}
