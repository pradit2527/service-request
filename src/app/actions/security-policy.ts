"use server";

import { revalidatePath } from "next/cache";
import { firstIssuePerField, type ActionState } from "@/lib/action-state";
import { writeAudit } from "@/lib/audit";
import { requireUser } from "@/lib/dal";
import { db } from "@/lib/db";
import type { Translate } from "@/lib/i18n";
import { getI18n } from "@/lib/i18n-server";
import { isAdmin } from "@/lib/permissions";
import { changedPolicyValues, normalizePolicy, securityPolicySchema } from "@/lib/security-policy";
import { SECURITY_POLICY_ID } from "@/lib/security-policy-store";

function adminsOnly(t: Translate) {
  return t(
    "แก้นโยบายความปลอดภัยได้เฉพาะผู้ดูแลระบบ",
    "ແກ້ນະໂຍບາຍຄວາມປອດໄພໄດ້ສະເພາະຜູ້ດູແລລະບົບ",
    "Only an administrator can change the security policy",
  );
}

/** Saves the account security policy. It applies from the next request: the next wrong password, the next sign-in. */
export async function saveSecurityPolicy(_prev: ActionState, formData: FormData): Promise<ActionState> {
  const { t } = await getI18n();
  const actor = await requireUser();
  if (!isAdmin(actor)) return { error: adminsOnly(t) };

  const parsed = securityPolicySchema(t).safeParse({
    lockAttempts: String(formData.get("lockAttempts") ?? ""),
    lockMinutes: String(formData.get("lockMinutes") ?? ""),
    sessionDays: String(formData.get("sessionDays") ?? ""),
    idleMinutes: String(formData.get("idleMinutes") ?? ""),
    tempPasswordHours: String(formData.get("tempPasswordHours") ?? ""),
  });
  if (!parsed.success) {
    return {
      error: t("กรุณาตรวจสอบข้อมูลที่กรอกอีกครั้ง", "ກະລຸນາກວດສອບຂໍ້ມູນທີ່ກອກອີກຄັ້ງ", "Please check the information you entered"),
      fieldErrors: firstIssuePerField(parsed.error),
    };
  }

  const stored = await db.securityPolicy.findUnique({
    where: { id: SECURITY_POLICY_ID },
    select: { lockAttempts: true, lockMinutes: true, sessionDays: true, idleMinutes: true, tempPasswordHours: true },
  });
  const changes = changedPolicyValues(normalizePolicy(stored), parsed.data);
  if (changes.length > 0 || !stored) {
    await db.$transaction(async (tx) => {
      await tx.securityPolicy.upsert({
        where: { id: SECURITY_POLICY_ID },
        create: { id: SECURITY_POLICY_ID, ...parsed.data, updatedById: actor.id },
        update: { ...parsed.data, updatedById: actor.id },
      });
      if (changes.length > 0) {
        await writeAudit(tx, actor.id, {
          action: "POLICY_UPDATED",
          entity: "SECURITY_POLICY",
          entityId: String(SECURITY_POLICY_ID),
          summary: changes.join(", "),
        });
      }
    });
  }

  revalidatePath("/admin/security");
  return { ok: true };
}

/** Ends every lock after wrong passwords at once, and starts every counter of wrong passwords again. */
export async function unlockAllAccounts(): Promise<ActionState> {
  const { t } = await getI18n();
  const actor = await requireUser();
  if (!isAdmin(actor)) return { error: adminsOnly(t) };

  const unlocked = await db.$transaction(async (tx) => {
    const result = await tx.user.updateMany({
      where: { OR: [{ lockedUntil: { not: null } }, { failedLoginCount: { gt: 0 } }] },
      data: { lockedUntil: null, failedLoginCount: 0 },
    });
    await writeAudit(tx, actor.id, {
      action: "ACCOUNTS_UNLOCKED",
      entity: "SECURITY_POLICY",
      entityId: String(SECURITY_POLICY_ID),
      summary: `${result.count} account(s)`,
    });
    return result.count;
  });

  revalidatePath("/admin/security");
  return {
    ok: true,
    info: t(`ปลดล็อกแล้ว ${unlocked} บัญชี`, `ປົດລັອກແລ້ວ ${unlocked} ບັນຊີ`, `Unlocked ${unlocked} ${unlocked === 1 ? "account" : "accounts"}`),
  };
}
