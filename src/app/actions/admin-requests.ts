"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";
import { firstIssuePerField, type ActionState } from "@/lib/action-state";
import { ADMIN_REQUEST_FIELDS, EDITABLE_REQUEST_FIELDS, changedFields } from "@/lib/admin-rules";
import { requireSystemManager } from "@/lib/dal";
import { db } from "@/lib/db";
import type { Translate } from "@/lib/i18n";
import { getI18n } from "@/lib/i18n-server";
import { PRIORITIES } from "@/lib/labels";
import { canEditRequest } from "@/lib/permissions";
import { REQUEST_TYPE_DEFS, isRequestType, validateFields, withProjectFields } from "@/lib/request-types";
import { parseStoredFields } from "@/lib/service-types";
import { safeReturn } from "@/lib/safe-return";
import { SLA_TIERS, SLA_TIER_DEF, dueDates, slaPatchForStatusChange } from "@/lib/sla";
import { getSlaCalendar } from "@/lib/sla-calendar";
import { CLOSED_STATUSES, DECISION_STATUSES, REQUEST_STATUSES } from "@/lib/status";

function notFoundMessage(t: Translate) {
  return t("ไม่พบคำขอ", "ບໍ່ພົບຄຳຂໍ", "Request not found");
}

function revalidateRequest(requestId: string) {
  revalidatePath("/admin/requests");
  revalidatePath("/reports", "layout");
  revalidatePath(`/requests/${requestId}`);
  revalidatePath("/requests");
  revalidatePath("/approvals");
  revalidatePath("/");
}

function editSchema(t: Translate) {
  return z.object({
    requestId: z.string().min(1),
    title: z
      .string()
      .trim()
      .min(3, { error: t("หัวข้อต้องมีอย่างน้อย 3 ตัวอักษร", "ຫົວຂໍ້ຕ້ອງມີຢ່າງໜ້ອຍ 3 ຕົວອັກສອນ", "Subject must be at least 3 characters") })
      .max(150, { error: t("หัวข้อยาวเกิน 150 ตัวอักษร", "ຫົວຂໍ້ຍາວເກີນ 150 ຕົວອັກສອນ", "Subject must be 150 characters or fewer") }),
    description: z
      .string()
      .trim()
      .min(10, { error: t("เหตุผลต้องมีอย่างน้อย 10 ตัวอักษร", "ເຫດຜົນຕ້ອງມີຢ່າງໜ້ອຍ 10 ຕົວອັກສອນ", "Reason must be at least 10 characters") })
      .max(5000, { error: t("เหตุผลยาวเกิน 5,000 ตัวอักษร", "ເຫດຜົນຍາວເກີນ 5,000 ຕົວອັກສອນ", "Reason must be 5,000 characters or fewer") }),
    priority: z.enum(PRIORITIES, { error: t("ความสำคัญไม่ถูกต้อง", "ຄວາມສຳຄັນບໍ່ຖືກຕ້ອງ", "Invalid priority") }),
    neededBy: z
      .string()
      .trim()
      .refine((v) => /^\d{4}-\d{2}-\d{2}$/.test(v) && !Number.isNaN(new Date(`${v}T00:00:00Z`).getTime()), {
        error: t("วันที่ไม่ถูกต้อง", "ວັນທີບໍ່ຖືກຕ້ອງ", "Invalid date"),
      }),
    requestedForName: z
      .string()
      .trim()
      .max(150, { error: t("ชื่อยาวเกิน 150 ตัวอักษร", "ຊື່ຍາວເກີນ 150 ຕົວອັກສອນ", "Name must be 150 characters or fewer") }),
    approverId: z.string().trim(),
  });
}

/**
 * Edits the details of a request. The type, the type-specific details, the status and the SLA are not changed
 * here (they follow the workflow on the request page). The approver can change only while it awaits approval.
 */
export async function updateRequestByAdmin(_prev: ActionState, formData: FormData): Promise<ActionState> {
  const { t } = await getI18n();
  const actor = await requireSystemManager();

  const parsed = editSchema(t).safeParse({
    requestId: formData.get("requestId") ?? "",
    title: formData.get("title") ?? "",
    description: formData.get("description") ?? "",
    priority: formData.get("priority") ?? "",
    neededBy: formData.get("neededBy") ?? "",
    requestedForName: formData.get("requestedForName") ?? "",
    approverId: formData.get("approverId") ?? "",
  });
  if (!parsed.success) {
    return {
      error: t("กรุณาตรวจสอบข้อมูลที่กรอกอีกครั้ง", "ກະລຸນາກວດສອບຂໍ້ມູນທີ່ກອກອີກຄັ້ງ", "Please check the information you entered"),
      fieldErrors: firstIssuePerField(parsed.error),
    };
  }
  const { requestId, title, description, priority, neededBy, requestedForName, approverId } = parsed.data;

  const request = await db.serviceRequest.findFirst({
    where: { id: requestId, deletedAt: null },
    select: {
      id: true,
      status: true,
      requesterId: true,
      title: true,
      description: true,
      priority: true,
      neededBy: true,
      requestedForName: true,
      approverId: true,
      deletedAt: true,
      approver: { select: { name: true } },
    },
  });
  if (!request || !canEditRequest(actor, request)) return { error: notFoundMessage(t) };

  let newApprover: { id: string; name: string } | null = null;
  if (request.status === "PENDING_APPROVAL" && approverId && approverId !== request.approverId) {
    newApprover = await db.user.findFirst({
      where: { id: approverId, isActive: true, role: "MANAGER", NOT: { id: request.requesterId } },
      select: { id: true, name: true },
    });
    if (!newApprover) {
      return {
        error: t("กรุณาตรวจสอบข้อมูลที่กรอกอีกครั้ง", "ກະລຸນາກວດສອບຂໍ້ມູນທີ່ກອກອີກຄັ້ງ", "Please check the information you entered"),
        fieldErrors: { approverId: t("กรุณาเลือกหัวหน้างานผู้อนุมัติ", "ກະລຸນາເລືອກຫົວໜ້າງານຜູ້ອະນຸມັດ", "Please select an approving manager") },
      };
    }
  }

  const before = {
    title: request.title,
    description: request.description,
    priority: request.priority,
    neededBy: request.neededBy ? request.neededBy.toISOString().slice(0, 10) : "",
    requestedForName: request.requestedForName ?? "",
  };
  const after = { title, description, priority, neededBy, requestedForName };
  const changed = changedFields(before, after, EDITABLE_REQUEST_FIELDS);

  if (changed.length > 0 || newApprover) {
    await db.$transaction(async (tx) => {
      await tx.serviceRequest.update({
        where: { id: requestId },
        data: {
          title,
          description,
          priority,
          neededBy: new Date(`${neededBy}T00:00:00Z`),
          requestedForName: requestedForName || null,
          ...(newApprover ? { approverId: newApprover.id } : {}),
        },
      });
      if (changed.length > 0) {
        await tx.requestEvent.create({ data: { requestId, actorId: actor.id, action: "EDITED", toValue: changed.join(",") } });
      }
      if (newApprover) {
        await tx.requestEvent.create({
          data: { requestId, actorId: actor.id, action: "APPROVER_CHANGED", fromValue: request.approver?.name ?? null, toValue: newApprover.name },
        });
      }
    });
  }

  revalidateRequest(requestId);
  // From a report pop-up the form says where to return to; anything outside the reports and system management is ignored.
  const returnTo = formData.get("returnTo");
  redirect(safeReturn(typeof returnTo === "string" ? returnTo : null, "/admin/requests"));
}

/** Soft delete: the request is hidden everywhere except system management, where it can be restored. */
export async function deleteRequest(_prev: ActionState, formData: FormData): Promise<ActionState> {
  const { t } = await getI18n();
  const actor = await requireSystemManager();
  const requestId = String(formData.get("requestId") ?? "");

  const outcome = await db.$transaction(async (tx) => {
    const updated = await tx.serviceRequest.updateMany({
      where: { id: requestId, deletedAt: null },
      data: { deletedAt: new Date(), deletedById: actor.id },
    });
    if (updated.count === 1) {
      await tx.requestEvent.create({ data: { requestId, actorId: actor.id, action: "DELETED" } });
      return "deleted" as const;
    }
    // Nothing changed: it is either already deleted (pressed twice) or does not exist.
    return (await tx.serviceRequest.count({ where: { id: requestId } })) > 0 ? ("already" as const) : ("missing" as const);
  });

  if (outcome === "missing") return { error: notFoundMessage(t) };
  revalidateRequest(requestId);
  return { ok: true };
}

export async function restoreRequest(_prev: ActionState, formData: FormData): Promise<ActionState> {
  const { t } = await getI18n();
  const actor = await requireSystemManager();
  const requestId = String(formData.get("requestId") ?? "");

  const outcome = await db.$transaction(async (tx) => {
    const updated = await tx.serviceRequest.updateMany({
      where: { id: requestId, deletedAt: { not: null } },
      data: { deletedAt: null, deletedById: null },
    });
    if (updated.count === 1) {
      await tx.requestEvent.create({ data: { requestId, actorId: actor.id, action: "RESTORED" } });
      return "restored" as const;
    }
    return (await tx.serviceRequest.count({ where: { id: requestId } })) > 0 ? ("already" as const) : ("missing" as const);
  });

  if (outcome === "missing") return { error: notFoundMessage(t) };
  revalidateRequest(requestId);
  return { ok: true };
}

// ---------------------------------------------------------------------------------------------
// The full editor: every field of a request, for system management
// ---------------------------------------------------------------------------------------------

function fullSchema(t: Translate) {
  return editSchema(t).omit({ approverId: true }).extend({
    type: z.string().refine(isRequestType, { error: t("ประเภทคำขอไม่ถูกต้อง", "ປະເພດຄຳຂໍບໍ່ຖືກຕ້ອງ", "Invalid request type") }),
    status: z.enum(REQUEST_STATUSES, { error: t("สถานะไม่ถูกต้อง", "ສະຖານະບໍ່ຖືກຕ້ອງ", "Invalid status") }),
    slaTier: z.enum(SLA_TIERS, { error: t("ระดับ SLA ไม่ถูกต้อง", "ລະດັບ SLA ບໍ່ຖືກຕ້ອງ", "Invalid SLA tier") }),
    requesterId: z.string().trim().min(1, { error: t("กรุณาเลือกผู้ขอ", "ກະລຸນາເລືອກຜູ້ຂໍ", "Please select the requester") }),
    approverId: z.string().trim(),
    assigneeId: z.string().trim(),
  });
}

/** The fields the full editor compares and lists in the EDITED event (the people and status changes have events of their own). */
const EDITED_BY_FULL_EDITOR = ADMIN_REQUEST_FIELDS.filter(
  (key): key is Exclude<(typeof ADMIN_REQUEST_FIELDS)[number], "comment" | "commentDeleted"> => key !== "comment" && key !== "commentDeleted",
);

const checkInput = (t: Translate) => t("กรุณาตรวจสอบข้อมูลที่กรอกอีกครั้ง", "ກະລຸນາກວດສອບຂໍ້ມູນທີ່ກອກອີກຄັ້ງ", "Please check the information you entered");

/**
 * The type-specific values in a form that can be compared: every value a string, numbers included, empty ones
 * left out, keys in a fixed order. So saving the form with the same answers never counts as a change.
 */
function detailsAsStrings(details: unknown): Record<string, string> {
  const out: Record<string, string> = {};
  if (details && typeof details === "object") {
    const entries = Object.entries(details as Record<string, unknown>).sort(([a], [b]) => a.localeCompare(b));
    for (const [key, value] of entries) {
      if ((typeof value === "string" && value !== "") || typeof value === "number") out[key] = String(value);
    }
  }
  return out;
}

/**
 * Saves every field of a request from the full editor of system management: the type and its details, the
 * requester, approver, assignee, status and SLA tier as well as the subject, reason, priority and dates. Each kind
 * of change is written to the request's history the same way the workflow would write it, so the timeline and the
 * SLA clocks stay right: a status change starts or ends the SLA pause and sets the closed and decided marks, and a
 * new tier moves the due dates.
 */
export async function saveRequestByAdmin(_prev: ActionState, formData: FormData): Promise<ActionState> {
  const { t, lang } = await getI18n();
  const actor = await requireSystemManager();

  const parsed = fullSchema(t).safeParse({
    requestId: formData.get("requestId") ?? "",
    type: formData.get("type") ?? "",
    title: formData.get("title") ?? "",
    description: formData.get("description") ?? "",
    priority: formData.get("priority") ?? "",
    neededBy: formData.get("neededBy") ?? "",
    requestedForName: formData.get("requestedForName") ?? "",
    status: formData.get("status") ?? "",
    slaTier: formData.get("slaTier") ?? "",
    requesterId: formData.get("requesterId") ?? "",
    approverId: formData.get("approverId") ?? "",
    assigneeId: formData.get("assigneeId") ?? "",
  });
  if (!parsed.success) return { error: checkInput(t), fieldErrors: firstIssuePerField(parsed.error) };
  const { requestId, title, description, priority, neededBy, requestedForName, status, slaTier, requesterId, approverId, assigneeId } = parsed.data;

  const request = await db.serviceRequest.findFirst({
    where: { id: requestId, deletedAt: null },
    select: {
      id: true,
      type: true,
      details: true,
      status: true,
      slaTier: true,
      requesterId: true,
      approverId: true,
      assigneeId: true,
      title: true,
      description: true,
      priority: true,
      neededBy: true,
      requestedForName: true,
      deletedAt: true,
      createdAt: true,
      firstResponseAt: true,
      slaPausedAt: true,
      slaPausedMinutes: true,
      requester: { select: { name: true } },
      approver: { select: { name: true } },
      assignee: { select: { name: true } },
      serviceType: { select: { fields: true } },
    },
  });
  if (!request || !canEditRequest(actor, request)) return { error: notFoundMessage(t) };

  // A request filed under a service type an administrator added keeps that type and is checked against its fields.
  const type = request.serviceType ? request.type : parsed.data.type;
  const fields = request.serviceType ? withProjectFields(parseStoredFields(request.serviceType.fields)) : REQUEST_TYPE_DEFS[type].fields;
  const raw: Record<string, string> = {};
  for (const field of fields) raw[field.name] = String(formData.get(`d_${field.name}`) ?? "");
  const details = validateFields(fields, raw, lang);
  if (Object.keys(details.errors).length > 0) {
    const fieldErrors: Record<string, string> = {};
    for (const [name, message] of Object.entries(details.errors)) fieldErrors[`d_${name}`] = message;
    return { error: checkInput(t), fieldErrors };
  }

  // The people named must exist and fit the role: any active user can be the requester, a manager other than the
  // requester approves, and someone of the IT team (or a department head) is assigned.
  const [requester, approver, assignee] = await Promise.all([
    requesterId === request.requesterId
      ? Promise.resolve({ id: request.requesterId, name: request.requester.name })
      : db.user.findFirst({ where: { id: requesterId, isActive: true }, select: { id: true, name: true } }),
    approverId
      ? db.user.findFirst({ where: { id: approverId, isActive: true, role: "MANAGER" }, select: { id: true, name: true } })
      : Promise.resolve(null),
    assigneeId
      ? db.user.findFirst({
          where: { id: assigneeId, isActive: true, OR: [{ role: { in: ["IT_STAFF", "ADMIN"] } }, { canAssignRequests: true }] },
          select: { id: true, name: true },
        })
      : Promise.resolve(null),
  ]);
  const fieldErrors: Record<string, string> = {};
  if (!requester) fieldErrors.requesterId = t("ไม่พบผู้ใช้นี้ หรือถูกปิดการใช้งาน", "ບໍ່ພົບຜູ້ໃຊ້ນີ້ ຫຼື ຖືກປິດການໃຊ້ງານ", "This user does not exist or is deactivated");
  if (approverId && !approver) fieldErrors.approverId = t("กรุณาเลือกหัวหน้างานผู้อนุมัติ", "ກະລຸນາເລືອກຫົວໜ້າງານຜູ້ອະນຸມັດ", "Please select an approving manager");
  if (approver && approver.id === requesterId) {
    fieldErrors.approverId = t("ผู้อนุมัติต้องไม่ใช่ผู้ขอเอง", "ຜູ້ອະນຸມັດຕ້ອງບໍ່ແມ່ນຜູ້ຂໍເອງ", "The approver cannot be the requester");
  }
  if (assigneeId && !assignee) fieldErrors.assigneeId = t("กรุณาเลือกผู้รับผิดชอบจากทีม IT", "ກະລຸນາເລືອກຜູ້ຮັບຜິດຊອບຈາກທີມ IT", "Please select someone of the IT team");
  if (status === "PENDING_APPROVAL" && !approver) {
    fieldErrors.approverId = t("คำขอที่รอหัวหน้าอนุมัติต้องมีผู้อนุมัติ", "ຄຳຂໍທີ່ລໍຖ້າຫົວໜ້າອະນຸມັດຕ້ອງມີຜູ້ອະນຸມັດ", "A request waiting for approval needs an approver");
  }
  if (Object.keys(fieldErrors).length > 0 || !requester) return { error: checkInput(t), fieldErrors };

  const before = {
    title: request.title,
    description: request.description,
    priority: request.priority,
    neededBy: request.neededBy ? request.neededBy.toISOString().slice(0, 10) : "",
    requestedForName: request.requestedForName ?? "",
    type: request.type,
    details: JSON.stringify(detailsAsStrings(request.details)),
    requester: request.requesterId,
  };
  const after = {
    title,
    description,
    priority,
    neededBy,
    requestedForName,
    type,
    details: JSON.stringify(detailsAsStrings(details.values)),
    requester: requester.id,
  };
  const edited = changedFields(before, after, EDITED_BY_FULL_EDITOR);

  const now = new Date();
  const statusChanged = status !== request.status;
  const approverChanged = (approver?.id ?? null) !== request.approverId;
  const assigneeChanged = (assignee?.id ?? null) !== request.assigneeId;
  const tierChanged = slaTier !== request.slaTier;
  if (edited.length === 0 && !statusChanged && !approverChanged && !assigneeChanged && !tierChanged) {
    return redirectAfterSave(formData, requestId);
  }

  const cal = getSlaCalendar();
  // The pause bookkeeping of a status change, then the due dates of a new tier on top of it.
  const statusPatch = statusChanged
    ? slaPatchForStatusChange({
        tier: slaTier,
        createdAt: request.createdAt,
        pausedAt: request.slaPausedAt,
        pausedMinutes: request.slaPausedMinutes,
        firstResponseAt: request.firstResponseAt,
        to: status,
        now,
        cal,
      })
    : {};
  const pausedMinutes = statusPatch.slaPausedMinutes ?? request.slaPausedMinutes;
  const due = tierChanged ? dueDates(slaTier, request.createdAt, pausedMinutes, cal) : null;

  await db.$transaction(async (tx) => {
    await tx.serviceRequest.update({
      where: { id: requestId },
      data: {
        type,
        details: details.values,
        title,
        description,
        priority,
        neededBy: new Date(`${neededBy}T00:00:00Z`),
        requestedForName: requestedForName || null,
        requesterId: requester.id,
        approverId: approver?.id ?? null,
        assigneeId: assignee?.id ?? null,
        slaTier,
        ...(statusChanged
          ? {
              status,
              closedAt: CLOSED_STATUSES.includes(status) ? now : null,
              ...statusPatch,
              ...(DECISION_STATUSES.includes(status) ? { decidedById: actor.id, decidedAt: now } : {}),
            }
          : {}),
        ...(due
          ? { fulfillmentDueAt: due.fulfillmentDueAt, ...(request.firstResponseAt ? {} : { responseDueAt: due.responseDueAt }) }
          : {}),
      },
    });
    const event = (data: { action: "EDITED" | "STATUS_CHANGED" | "ASSIGNED" | "APPROVER_CHANGED" | "SLA_CHANGED"; fromValue?: string | null; toValue?: string | null }) =>
      tx.requestEvent.create({ data: { requestId, actorId: actor.id, ...data } });
    if (edited.length > 0) await event({ action: "EDITED", toValue: edited.join(",") });
    if (statusChanged) await event({ action: "STATUS_CHANGED", fromValue: request.status, toValue: status });
    if (assigneeChanged) await event({ action: "ASSIGNED", fromValue: request.assignee?.name ?? null, toValue: assignee?.name ?? null });
    if (approverChanged) await event({ action: "APPROVER_CHANGED", fromValue: request.approver?.name ?? null, toValue: approver?.name ?? null });
    if (tierChanged) await event({ action: "SLA_CHANGED", fromValue: SLA_TIER_DEF[request.slaTier].label, toValue: SLA_TIER_DEF[slaTier].label });
  });

  revalidateRequest(requestId);
  return redirectAfterSave(formData, requestId);
}

function redirectAfterSave(formData: FormData, requestId: string): never {
  const returnTo = formData.get("returnTo");
  redirect(safeReturn(typeof returnTo === "string" ? returnTo : null, `/admin/requests/${requestId}/edit?saved=1`));
}

// ---------------------------------------------------------------------------------------------
// Messages on a request
// ---------------------------------------------------------------------------------------------

function commentSchema(t: Translate) {
  return z.object({
    commentId: z.string().min(1),
    body: z
      .string()
      .trim()
      .min(1, { error: t("กรุณากรอกข้อความ", "ກະລຸນາກອກຂໍ້ຄວາມ", "Please enter a message") })
      .max(2000, { error: t("ข้อความยาวเกิน 2,000 ตัวอักษร", "ຂໍ້ຄວາມຍາວເກີນ 2,000 ຕົວອັກສອນ", "Message must be 2,000 characters or fewer") }),
    isInternal: z.boolean(),
  });
}

/** Rewrites a message on a request, or moves it between the public thread and the internal notes. */
export async function updateCommentByAdmin(_prev: ActionState, formData: FormData): Promise<ActionState> {
  const { t } = await getI18n();
  const actor = await requireSystemManager();

  const parsed = commentSchema(t).safeParse({
    commentId: formData.get("commentId") ?? "",
    body: formData.get("body") ?? "",
    isInternal: formData.get("isInternal") === "on",
  });
  if (!parsed.success) return { fieldErrors: firstIssuePerField(parsed.error) };
  const { commentId, body, isInternal } = parsed.data;

  const comment = await db.requestComment.findUnique({
    where: { id: commentId },
    select: { id: true, body: true, isInternal: true, requestId: true, request: { select: { deletedAt: true } } },
  });
  if (!comment || comment.request.deletedAt) return { error: notFoundMessage(t) };
  if (comment.body === body && comment.isInternal === isInternal) return { ok: true };

  await db.$transaction([
    db.requestComment.update({ where: { id: commentId }, data: { body, isInternal } }),
    db.requestEvent.create({ data: { requestId: comment.requestId, actorId: actor.id, action: "EDITED", toValue: "comment" } }),
  ]);
  revalidateRequest(comment.requestId);
  revalidatePath(`/admin/requests/${comment.requestId}/edit`);
  return { ok: true };
}

/** Removes a message from a request for good; the history keeps a line saying one was removed. */
export async function deleteCommentByAdmin(_prev: ActionState, formData: FormData): Promise<ActionState> {
  const { t } = await getI18n();
  const actor = await requireSystemManager();
  const commentId = String(formData.get("commentId") ?? "");

  const comment = await db.requestComment.findUnique({ where: { id: commentId }, select: { id: true, requestId: true } });
  if (!comment) return { error: notFoundMessage(t) };

  await db.$transaction([
    db.requestComment.delete({ where: { id: commentId } }),
    db.requestEvent.create({ data: { requestId: comment.requestId, actorId: actor.id, action: "EDITED", toValue: "commentDeleted" } }),
  ]);
  revalidateRequest(comment.requestId);
  revalidatePath(`/admin/requests/${comment.requestId}/edit`);
  return { ok: true };
}
