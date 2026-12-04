"use server";

import { randomBytes } from "node:crypto";
import { redirect } from "next/navigation";
import type { ActionState } from "@/lib/action-state";
import { db } from "@/lib/db";
import { devLoginEnabled } from "@/lib/env";
import { getI18n } from "@/lib/i18n-server";
import { attemptsLeftMessage, lockedMessage } from "@/lib/login-messages";
import { afterFailedLogin, attemptsLeftToShow, isLocked, lockMinutesLeft, tempPasswordState } from "@/lib/login-rules";
import { hashPassword, verifyPassword } from "@/lib/password-hash";
import { AFTER_LOGIN, safeNext } from "@/lib/safe-next";
import { getSecurityPolicy } from "@/lib/security-policy-store";
import { getCurrentUser } from "@/lib/dal";
import { flashToast } from "@/lib/flash";
import { notifySecurity } from "@/lib/notify";
import { createSession, deleteSession, requestDevice } from "@/lib/session";

export async function logout() {
  await deleteSession();
  redirect("/login");
}

/**
 * Called by the browser about once a minute while the person is using the page without loading anything from the
 * server (typing in a long form, reading), so the server does not take them for idle. Returns false when the session
 * is over. Reading the user moves the "last seen" time on; that is all this does.
 */
export async function keepSessionAlive(): Promise<boolean> {
  const user = await getCurrentUser();
  if (!user) return false;
  if (user.sessionId) await db.authSession.updateMany({ where: { id: user.sessionId, revokedAt: null }, data: { lastSeenAt: new Date() } });
  return true;
}

/** The browser's idle timer ran out (or the person chose "sign out" in its warning): the sign-in page says why. */
export async function idleLogout() {
  await deleteSession("idle");
  redirect("/login?reason=idle");
}

// A hash of a password nobody knows. Checking a password against it takes as long as a real check, so the answer
// is no faster for an email that is not registered (or has no password) than for one that is.
let unknownUserHash: Promise<string> | undefined;
function hashOfNothing(): Promise<string> {
  unknownUserHash ??= hashPassword(randomBytes(16).toString("hex"));
  return unknownUserHash;
}

/**
 * Sign in with an email and a password. The answer never says which of the two was wrong. From the third wrong
 * password on it says how many tries are left, and after the last one the account is locked for a while: both
 * numbers come from the security policy.
 */
export async function passwordLogin(_prev: ActionState, formData: FormData): Promise<ActionState> {
  const { t } = await getI18n();
  const wrong = { error: t("อีเมลหรือรหัสผ่านไม่ถูกต้อง", "ອີເມວ ຫຼື ລະຫັດຜ່ານບໍ່ຖືກຕ້ອງ", "Incorrect email or password") };

  const email = String(formData.get("email") ?? "").trim().toLowerCase();
  const password = String(formData.get("password") ?? "");
  if (email === "" || password === "") return wrong;

  const user = await db.user.findUnique({
    where: { email },
    select: {
      id: true,
      isActive: true,
      passwordHash: true,
      mustChangePassword: true,
      tempPasswordExpiresAt: true,
      failedLoginCount: true,
      lockedUntil: true,
    },
  });

  const now = new Date();
  if (user?.isActive && user.passwordHash && user.lockedUntil && isLocked(user.lockedUntil, now)) {
    return { error: lockedMessage(t, lockMinutesLeft(user.lockedUntil, now)), lockedUntil: user.lockedUntil.toISOString() };
  }

  const canSignIn = Boolean(user?.isActive && user.passwordHash);
  const matches = await verifyPassword(password, canSignIn ? user!.passwordHash : await hashOfNothing());

  if (!user || !canSignIn || !matches) {
    if (user && canSignIn) {
      const policy = await getSecurityPolicy();
      const counters = afterFailedLogin(user.failedLoginCount, now, policy);
      await db.user.update({ where: { id: user.id }, data: counters });
      if (counters.lockedUntil) {
        await notifySecurity(user.id, "account_locked", { ...(await requestDevice()), detail: counters.lockedUntil.toISOString() });
        return { error: lockedMessage(t, lockMinutesLeft(counters.lockedUntil, now)), lockedUntil: counters.lockedUntil.toISOString() };
      }
      const left = attemptsLeftToShow(counters.failedLoginCount, policy);
      if (left !== null) return { error: `${wrong.error} · ${attemptsLeftMessage(t, left)}` };
    }
    return wrong;
  }

  // The temporary password an administrator gave has run out. Said only to someone who typed it correctly, so it
  // tells a stranger nothing; it is not counted as a wrong password.
  if (tempPasswordState(user, now) === "expired") {
    return {
      error: t(
        "รหัสผ่านชั่วคราวหมดอายุแล้ว กรุณาติดต่อผู้ดูแลระบบเพื่อรีเซ็ตใหม่",
        "ລະຫັດຜ່ານຊົ່ວຄາວໝົດອາຍຸແລ້ວ ກະລຸນາຕິດຕໍ່ຜູ້ດູແລລະບົບເພື່ອຣີເຊັດໃໝ່",
        "This temporary password has expired. Ask an administrator to reset it again",
      ),
    };
  }

  await db.user.update({ where: { id: user.id }, data: { failedLoginCount: 0, lockedUntil: null, lastLoginAt: now } });
  // "Keep me signed in" unticked: the browser forgets the session when it closes.
  await createSession(user.id, { remember: formData.get("remember") === "on" });
  await notifySecurity(user.id, "login_success", await requestDevice());
  if (!user.mustChangePassword) await flashToast("login");
  // Someone with a temporary password goes straight to the screen where they replace it.
  redirect(user.mustChangePassword ? "/set-password" : safeNext(String(formData.get("next") ?? "")));
}

// Local development only: sign in as one of the seeded users without Google.
export async function devLogin(formData: FormData) {
  if (!devLoginEnabled()) redirect("/login");

  const userId = String(formData.get("userId") ?? "");
  const user = await db.user.findUnique({ where: { id: userId, isActive: true }, select: { id: true } });
  if (!user) redirect("/login?error=inactive");

  await createSession(user.id);
  redirect(AFTER_LOGIN);
}
