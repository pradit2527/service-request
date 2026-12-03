// Rules for signing in with a password that need no database access, so they can be unit-tested.
// How many wrong passwords lock an account, and for how long, come from the security policy (security-policy.ts).

import type { SecurityPolicy } from "./security-policy";

type LockPolicy = Pick<SecurityPolicy, "lockAttempts" | "lockMinutes">;

/** The counters to store after one more wrong password. The last allowed mistake locks the account and starts the count again. */
export function afterFailedLogin(failedLoginCount: number, now: Date, policy: LockPolicy): { failedLoginCount: number; lockedUntil: Date | null } {
  const count = failedLoginCount + 1;
  if (count < policy.lockAttempts) return { failedLoginCount: count, lockedUntil: null };
  return { failedLoginCount: 0, lockedUntil: new Date(now.getTime() + policy.lockMinutes * 60_000) };
}

/** The wrong password from which the answer says how many tries are left (the first two do not). */
export const ATTEMPTS_LEFT_SHOWN_FROM = 3;

/**
 * How many tries are left to show after a wrong password that left the counter at `failedLoginCount`, or null when
 * it is too early to say (or the account is now locked, which has its own message).
 */
export function attemptsLeftToShow(failedLoginCount: number, policy: LockPolicy): number | null {
  if (failedLoginCount < ATTEMPTS_LEFT_SHOWN_FROM) return null;
  const left = policy.lockAttempts - failedLoginCount;
  return left > 0 ? left : null;
}

export function isLocked(lockedUntil: Date | null, now: Date): boolean {
  return lockedUntil !== null && lockedUntil.getTime() > now.getTime();
}

/** Whole minutes to wait, rounded up, and at least one. */
export function lockMinutesLeft(lockedUntil: Date, now: Date): number {
  return Math.max(1, Math.ceil((lockedUntil.getTime() - now.getTime()) / 60_000));
}

/**
 * A session opened before the password was last set or changed is no longer valid, so changing a password signs the
 * account out everywhere else. `issuedAt` is the token's "iat" in whole seconds; the session opened by the change
 * itself carries the same second and stays valid.
 */
export function sessionPredatesPasswordChange(issuedAt: number | undefined, passwordChangedAt: Date | null): boolean {
  if (passwordChangedAt === null) return false;
  if (issuedAt === undefined) return true;
  return issuedAt < Math.floor(passwordChangedAt.getTime() / 1000);
}

/** When a temporary password given now stops working. */
export function tempPasswordExpiry(now: Date, policy: Pick<SecurityPolicy, "tempPasswordHours">): Date {
  return new Date(now.getTime() + policy.tempPasswordHours * 60 * 60_000);
}

export type TempPasswordState = "none" | "active" | "expired";

/**
 * Where an account stands with a temporary password: none, one that must be replaced at the next sign-in, or one
 * that ran out before it was used (the administrator has to reset it again). One given before temporary passwords
 * had an expiry time has none, and stays active until it is replaced.
 */
export function tempPasswordState(user: { mustChangePassword: boolean; tempPasswordExpiresAt: Date | null }, now: Date): TempPasswordState {
  if (!user.mustChangePassword) return "none";
  if (user.tempPasswordExpiresAt !== null && user.tempPasswordExpiresAt.getTime() <= now.getTime()) return "expired";
  return "active";
}
