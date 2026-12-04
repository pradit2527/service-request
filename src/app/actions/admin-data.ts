"use server";

import { revalidatePath } from "next/cache";
import type { ActionState } from "@/lib/action-state";
import { COUNTER_PROBLEM_LABEL, PURGE_AFTER_DAYS, counterProblem } from "@/lib/admin-rules";
import { writeAudit } from "@/lib/audit";
import { requireSystemManager, type CurrentUser } from "@/lib/dal";
import { db } from "@/lib/db";
import { getI18n } from "@/lib/i18n-server";
import { notifySecurity } from "@/lib/notify";
import { isAdmin } from "@/lib/permissions";
import { revokeSession } from "@/lib/session";

// The system data screen (/admin/data) is for administrators only: it reaches into sessions and running numbers.

async function requireAdmin(): Promise<CurrentUser | null> {
  const actor = await requireSystemManager();
  return isAdmin(actor) ? actor : null;
}

function notAllowed(t: Awaited<ReturnType<typeof getI18n>>["t"]) {
  return t("เฉพาะผู้ดูแลระบบเท่านั้น", "ສະເພາະຜູ້ດູແລລະບົບເທົ່ານັ້ນ", "Administrators only");
}

/** Signs one device of one user out. The user is told in their recent activity, as when they do it themselves. */
export async function revokeSessionByAdmin(_prev: ActionState, formData: FormData): Promise<ActionState> {
  const { t } = await getI18n();
  const actor = await requireAdmin();
  if (!actor) return { error: notAllowed(t) };
  const sessionId = String(formData.get("sessionId") ?? "");

  const session = await db.authSession.findUnique({
    where: { id: sessionId },
    select: { id: true, userId: true, revokedAt: true, userAgent: true, ip: true, user: { select: { email: true } } },
  });
  if (!session || session.revokedAt) return { error: t("ไม่พบอุปกรณ์นี้ หรือออกจากระบบไปแล้ว", "ບໍ່ພົບອຸປະກອນນີ້ ຫຼື ອອກລະບົບໄປແລ້ວ", "Device not found, or already signed out") };

  await db.$transaction(async (tx) => {
    await revokeSession(session.id, "signed_out_by_admin", tx);
    await notifySecurity(session.userId, "sessions_signed_out", { userAgent: session.userAgent, ip: session.ip, detail: 1 }, tx);
    await writeAudit(tx, actor.id, { action: "SESSION_REVOKED", entity: "USER", entityId: session.userId, summary: `${session.user.email} #${session.id}` });
  });
  revalidatePath("/admin/data");
  return { ok: true };
}

/** Sets a running number, for example after requests were imported. It may only go up (see counterProblem). */
export async function setCounter(_prev: ActionState, formData: FormData): Promise<ActionState> {
  const { t } = await getI18n();
  const actor = await requireAdmin();
  if (!actor) return { error: notAllowed(t) };
  const key = String(formData.get("key") ?? "");
  const input = String(formData.get("value") ?? "");

  const counter = await db.counter.findUnique({ where: { key } });
  if (!counter) return { error: t("ไม่พบตัวนับนี้", "ບໍ່ພົບຕົວນັບນີ້", "Counter not found") };
  const problem = counterProblem(counter.value, input);
  if (problem) return { fieldErrors: { value: t(COUNTER_PROBLEM_LABEL[problem]) } };
  const value = Number(input.trim());
  if (value === counter.value) return { ok: true };

  const moved = await db.$transaction(async (tx) => {
    // Guard on the value read, so two administrators cannot both move it at once.
    const updated = await tx.counter.updateMany({ where: { key, value: counter.value }, data: { value } });
    if (updated.count !== 1) return true;
    await writeAudit(tx, actor.id, { action: "COUNTER_UPDATED", entity: "COUNTER", entityId: key, summary: `${key}: ${counter.value} → ${value}` });
    return false;
  });
  revalidatePath("/admin/data");
  if (moved) return { error: t("ตัวนับถูกเปลี่ยนไปแล้ว กรุณารีเฟรชหน้าแล้วลองใหม่", "ຕົວນັບຖືກປ່ຽນໄປແລ້ວ ກະລຸນາໂຫຼດໜ້າໃໝ່ ແລ້ວລອງໃໝ່", "The counter has already changed. Refresh the page and try again") };
  return { ok: true };
}

/** Deletes sessions that ended (signed out or expired) more than PURGE_AFTER_DAYS ago. Live sessions are never touched. */
export async function purgeEndedSessions(): Promise<ActionState> {
  const { t } = await getI18n();
  const actor = await requireAdmin();
  if (!actor) return { error: notAllowed(t) };
  const cutoff = new Date(Date.now() - PURGE_AFTER_DAYS * 86_400_000);

  const removed = await db.$transaction(async (tx) => {
    const result = await tx.authSession.deleteMany({
      where: { OR: [{ revokedAt: { lt: cutoff } }, { expiresAt: { lt: cutoff } }] },
    });
    if (result.count > 0) {
      await writeAudit(tx, actor.id, { action: "DATA_PURGED", entity: "SYSTEM", entityId: "sessions", summary: `${result.count} ended sessions older than ${PURGE_AFTER_DAYS} days` });
    }
    return result.count;
  });
  revalidatePath("/admin/data");
  return { ok: true, info: t(`ลบไป ${removed} รายการ`, `ລຶບໄປ ${removed} ລາຍການ`, `${removed} ${removed === 1 ? "entry" : "entries"} deleted`) };
}

/** Deletes notifications that were read more than PURGE_AFTER_DAYS ago. Unread ones stay. */
export async function purgeReadNotifications(): Promise<ActionState> {
  const { t } = await getI18n();
  const actor = await requireAdmin();
  if (!actor) return { error: notAllowed(t) };
  const cutoff = new Date(Date.now() - PURGE_AFTER_DAYS * 86_400_000);

  const removed = await db.$transaction(async (tx) => {
    const result = await tx.notification.deleteMany({ where: { readAt: { lt: cutoff } } });
    if (result.count > 0) {
      await writeAudit(tx, actor.id, { action: "DATA_PURGED", entity: "SYSTEM", entityId: "notifications", summary: `${result.count} read notifications older than ${PURGE_AFTER_DAYS} days` });
    }
    return result.count;
  });
  revalidatePath("/admin/data");
  return { ok: true, info: t(`ลบไป ${removed} รายการ`, `ລຶບໄປ ${removed} ລາຍການ`, `${removed} ${removed === 1 ? "entry" : "entries"} deleted`) };
}
