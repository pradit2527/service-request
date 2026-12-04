"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";
import type { ActionState } from "@/lib/action-state";
import { writeAudit } from "@/lib/audit";
import { requireSignedInUser } from "@/lib/dal";
import { db } from "@/lib/db";
import type { Translate } from "@/lib/i18n";
import { getI18n } from "@/lib/i18n-server";
import { lockedMessage } from "@/lib/login-messages";
import { afterFailedLogin, isLocked, lockMinutesLeft, tempPasswordState } from "@/lib/login-rules";
import { flashToast } from "@/lib/flash";
import { getSecurityPolicy } from "@/lib/security-policy-store";
import { hashPassword, verifyPassword } from "@/lib/password-hash";
import { notifySecurity } from "@/lib/notify";
import { createSession, deleteSession, requestDevice, revokeSessions } from "@/lib/session";
import { departmentField, passwordField, phoneField } from "@/lib/user-fields";
import { AFTER_LOGIN } from "@/lib/safe-next";

// Role changes and user management live in admin-users.ts; this file is the signed-in user's own profile.
// These actions use requireSignedInUser(), not requireUser(): someone who must still replace a temporary password
// is sent to this page, and has to be able to use it.

function profileSchema(t: Translate) {
  return z.object({ department: departmentField(t), phone: phoneField(t) });
}

export async function updateProfile(_prev: ActionState, formData: FormData): Promise<ActionState> {
  const { t } = await getI18n();
  const user = await requireSignedInUser();

  const parsed = profileSchema(t).safeParse({
    department: formData.get("department") ?? "",
    phone: formData.get("phone") ?? "",
  });
  if (!parsed.success) {
    const fieldErrors: Record<string, string> = {};
    for (const issue of parsed.error.issues) fieldErrors[String(issue.path[0])] ??= issue.message;
    return { fieldErrors };
  }

  await db.user.update({
    where: { id: user.id },
    data: { department: parsed.data.department || null, phone: parsed.data.phone || null },
  });

  revalidatePath("/profile");
  return { ok: true };
}

/**
 * Sets the signed-in user's own password. Someone who already has one must give it first (a stolen session alone is not
 * enough to take the account over); someone who signs in with Google and has none yet can simply set one.
 * Every other session of the account ends, and the one that made the change stays signed in.
 */
export async function changePassword(_prev: ActionState, formData: FormData): Promise<ActionState> {
  const { t } = await getI18n();
  const user = await requireSignedInUser();

  const current = String(formData.get("currentPassword") ?? "");
  const confirm = String(formData.get("confirmPassword") ?? "");
  const parsed = passwordField(t).safeParse(String(formData.get("newPassword") ?? ""));

  const row = await db.user.findUnique({ where: { id: user.id }, select: { passwordHash: true, failedLoginCount: true, lockedUntil: true } });
  if (!row) return { error: t("ไม่พบผู้ใช้", "ບໍ່ພົບຜູ້ໃຊ້", "User not found") };

  const now = new Date();
  if (row.passwordHash && row.lockedUntil && isLocked(row.lockedUntil, now)) {
    return { error: lockedMessage(t, lockMinutesLeft(row.lockedUntil, now)) };
  }

  const fieldErrors: Record<string, string> = {};
  if (row.passwordHash && current === "") {
    fieldErrors.currentPassword = t("กรุณาใส่รหัสผ่านปัจจุบัน", "ກະລຸນາໃສ່ລະຫັດຜ່ານປັດຈຸບັນ", "Please enter your current password");
  }
  if (!parsed.success) {
    fieldErrors.newPassword = parsed.error.issues[0].message;
  } else if (parsed.data !== confirm) {
    fieldErrors.confirmPassword = t("รหัสผ่านใหม่ทั้งสองช่องไม่ตรงกัน", "ລະຫັດຜ່ານໃໝ່ທັງສອງຊ່ອງບໍ່ກົງກັນ", "The two new passwords do not match");
  }
  if (!parsed.success || Object.keys(fieldErrors).length > 0) return { fieldErrors };

  if (row.passwordHash) {
    if (!(await verifyPassword(current, row.passwordHash))) {
      await db.user.update({ where: { id: user.id }, data: afterFailedLogin(row.failedLoginCount, now, await getSecurityPolicy()) });
      return { fieldErrors: { currentPassword: t("รหัสผ่านปัจจุบันไม่ถูกต้อง", "ລະຫັດຜ່ານປັດຈຸບັນບໍ່ຖືກຕ້ອງ", "Your current password is incorrect") } };
    }
    if (current === parsed.data) {
      return {
        fieldErrors: {
          newPassword: t("รหัสผ่านใหม่ต้องไม่เหมือนรหัสเดิม", "ລະຫັດຜ່ານໃໝ່ຕ້ອງບໍ່ຄືລະຫັດເກົ່າ", "The new password must be different from the current one"),
        },
      };
    }
  }

  // The person chooses: sign out every other device (the default, recommended) or leave them signed in.
  const keepOthers = formData.get("otherDevices") === "keep";
  const passwordHash = await hashPassword(parsed.data);
  const signedOut = await db.$transaction(async (tx) => {
    await tx.user.update({
      where: { id: user.id },
      data: { passwordHash, mustChangePassword: false, tempPasswordExpiresAt: null, passwordChangedAt: now, failedLoginCount: 0, lockedUntil: null },
    });
    await writeAudit(tx, user.id, { action: "PASSWORD_CHANGED", entity: "USER", entityId: user.id, summary: user.email });
    return keepOthers ? 0 : revokeSessions(user.id, "password_changed", user.sessionId, tx);
  });

  // A sign-in from before sessions were stored has no row to keep: it gets a fresh session, since the change just
  // ended every one of those.
  if (!user.sessionId) await createSession(user.id);
  await notifySecurity(user.id, "password_changed", { ...(await requestDevice()), detail: signedOut });
  revalidatePath("/profile");
  return {
    ok: true,
    info: keepOthers
      ? t("เปลี่ยนรหัสผ่านสำเร็จ อุปกรณ์อื่นยังอยู่ในระบบ", "ປ່ຽນລະຫັດຜ່ານສຳເລັດ ອຸປະກອນອື່ນຍັງຢູ່ໃນລະບົບ", "Password changed. Your other devices stay signed in.")
      : t(
          `เปลี่ยนรหัสผ่านสำเร็จ ออกจากระบบ ${signedOut} อุปกรณ์อื่นแล้ว`,
          `ປ່ຽນລະຫັດຜ່ານສຳເລັດ ອອກລະບົບ ${signedOut} ອຸປະກອນອື່ນແລ້ວ`,
          `Password changed. ${signedOut} other ${signedOut === 1 ? "device" : "devices"} signed out.`,
        ),
  };
}

/** Signs the account out on every device except this one. */
export async function signOutOtherDevices(): Promise<ActionState> {
  const { t } = await getI18n();
  const user = await requireSignedInUser();
  const signedOut = await revokeSessions(user.id, "signed_out_by_user", user.sessionId);
  if (signedOut > 0) await notifySecurity(user.id, "sessions_signed_out", { ...(await requestDevice()), detail: signedOut });
  revalidatePath("/profile");
  return {
    ok: true,
    info: t(`ออกจากระบบ ${signedOut} อุปกรณ์อื่นแล้ว`, `ອອກລະບົບ ${signedOut} ອຸປະກອນອື່ນແລ້ວ`, `${signedOut} other ${signedOut === 1 ? "device" : "devices"} signed out`),
  };
}

/** Opening "recent activity" marks everything in it as read. */
export async function markNotificationsRead(): Promise<void> {
  const user = await requireSignedInUser();
  await db.notification.updateMany({ where: { userId: user.id, readAt: null }, data: { readAt: new Date() } });
}

/**
 * The forced step after signing in with a temporary password (ATECH Auth W-11 step 4): the person sets their own
 * password. There is no question about other devices here: every other one is signed out. The new password may not
 * be the temporary one, which the server checks against the stored hash.
 */
export async function setInitialPassword(_prev: ActionState, formData: FormData): Promise<ActionState> {
  const { t } = await getI18n();
  const user = await requireSignedInUser();
  if (!user.mustChangePassword) redirect(AFTER_LOGIN);

  const confirm = String(formData.get("confirmPassword") ?? "");
  const parsed = passwordField(t).safeParse(String(formData.get("newPassword") ?? ""));
  if (!parsed.success) return { fieldErrors: { newPassword: parsed.error.issues[0].message } };
  if (parsed.data !== confirm) {
    return { fieldErrors: { confirmPassword: t("รหัสผ่านใหม่ทั้งสองช่องไม่ตรงกัน", "ລະຫັດຜ່ານໃໝ່ທັງສອງຊ່ອງບໍ່ກົງກັນ", "The two new passwords do not match") } };
  }

  const row = await db.user.findUnique({ where: { id: user.id }, select: { passwordHash: true, mustChangePassword: true, tempPasswordExpiresAt: true } });
  if (!row) return { error: t("ไม่พบผู้ใช้", "ບໍ່ພົບຜູ້ໃຊ້", "User not found") };

  const now = new Date();
  // The temporary password ran out while the person was on this screen: they are signed out and told why.
  if (tempPasswordState(row, now) === "expired") {
    await deleteSession("temp_password_expired");
    redirect("/login?error=temp_expired");
  }
  if (row.passwordHash && (await verifyPassword(parsed.data, row.passwordHash))) {
    return {
      fieldErrors: {
        newPassword: t(
          "รหัสผ่านใหม่ต้องไม่เหมือนรหัสผ่านชั่วคราว",
          "ລະຫັດຜ່ານໃໝ່ຕ້ອງບໍ່ຄືລະຫັດຜ່ານຊົ່ວຄາວ",
          "The new password must be different from the temporary one",
        ),
      },
    };
  }

  const passwordHash = await hashPassword(parsed.data);
  const signedOut = await db.$transaction(async (tx) => {
    await tx.user.update({
      where: { id: user.id },
      data: { passwordHash, mustChangePassword: false, tempPasswordExpiresAt: null, passwordChangedAt: now, failedLoginCount: 0, lockedUntil: null },
    });
    await writeAudit(tx, user.id, { action: "PASSWORD_CHANGED", entity: "USER", entityId: user.id, summary: user.email });
    return revokeSessions(user.id, "password_changed", user.sessionId, tx);
  });
  if (!user.sessionId) await createSession(user.id);
  await notifySecurity(user.id, "password_changed", { ...(await requestDevice()), detail: signedOut });
  await flashToast("password_set");
  redirect(AFTER_LOGIN);
}
