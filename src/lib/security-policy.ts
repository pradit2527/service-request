// The account security policy (ATECH Auth Standard, section 5): the values an administrator can change without a
// deploy. Pure module: no database access, so the rules and limits are unit-testable. The stored row is read through
// security-policy-store.ts; everything that needs one of these values takes the policy as an argument instead of
// keeping a second copy in a constant.

import { z } from "zod";
import type { Translate } from "./i18n";

export type SecurityPolicy = {
  /** Wrong passwords in a row before the account is locked. */
  lockAttempts: number;
  /** How long that lock lasts, in minutes. */
  lockMinutes: number;
  /** How long a sign-in lasts before the password is asked again, in days. */
  sessionDays: number;
  /** Minutes without activity before a signed-in browser is signed out (with a one-minute warning). 0 turns it off. */
  idleMinutes: number;
  /** Hours a temporary password given by an administrator can be used to sign in. */
  tempPasswordHours: number;
};

/** The values of the standard, used until an administrator saves other ones. */
export const DEFAULT_SECURITY_POLICY: SecurityPolicy = { lockAttempts: 5, lockMinutes: 15, sessionDays: 30, idleMinutes: 10, tempPasswordHours: 24 };

/** What an administrator may set each value to (lowest, highest). */
export const SECURITY_POLICY_LIMITS: Record<keyof SecurityPolicy, readonly [number, number]> = {
  lockAttempts: [3, 10],
  lockMinutes: [1, 1440],
  sessionDays: [1, 365],
  // 0 is "off"; 1 would sign people out the moment the warning ends, so the shortest real value is 2.
  idleMinutes: [0, 480],
  tempPasswordHours: [1, 168],
};

function wholeNumber(t: Translate, key: keyof SecurityPolicy) {
  const [min, max] = SECURITY_POLICY_LIMITS[key];
  const message = t(`ต้องเป็นจำนวนเต็มตั้งแต่ ${min} ถึง ${max}`, `ຕ້ອງເປັນຈຳນວນເຕັມຕັ້ງແຕ່ ${min} ຫາ ${max}`, `Must be a whole number from ${min} to ${max}`);
  return z
    .string()
    .trim()
    .regex(/^\d{1,5}$/, { error: message })
    .transform((value) => Number(value))
    .refine((value) => value >= min && value <= max, { error: message });
}

/** Reads the values as an administrator typed them into the policy form. */
export function securityPolicySchema(t: Translate) {
  return z.object({
    lockAttempts: wholeNumber(t, "lockAttempts"),
    lockMinutes: wholeNumber(t, "lockMinutes"),
    sessionDays: wholeNumber(t, "sessionDays"),
    idleMinutes: wholeNumber(t, "idleMinutes").refine((value) => value !== 1, {
      error: t("ใส่ 0 เพื่อปิด หรือ 2 นาทีขึ้นไป", "ໃສ່ 0 ເພື່ອປິດ ຫຼື 2 ນາທີຂຶ້ນໄປ", "Use 0 to turn it off, or 2 minutes or more"),
    }),
    tempPasswordHours: wholeNumber(t, "tempPasswordHours"),
  });
}

/** A stored row may be missing or hold a value outside today's limits: every value falls back to the standard's own. */
export function normalizePolicy(row: Partial<SecurityPolicy> | null | undefined): SecurityPolicy {
  const out = { ...DEFAULT_SECURITY_POLICY };
  for (const key of Object.keys(out) as (keyof SecurityPolicy)[]) {
    const value = row?.[key];
    const [min, max] = SECURITY_POLICY_LIMITS[key];
    if (typeof value === "number" && Number.isInteger(value) && value >= min && value <= max) out[key] = value;
  }
  return out;
}

export function sessionSeconds(policy: Pick<SecurityPolicy, "sessionDays">): number {
  return policy.sessionDays * 24 * 60 * 60;
}

/** The names of the values that differ, for the change log. */
export function changedPolicyValues(before: SecurityPolicy, after: SecurityPolicy): string[] {
  return (Object.keys(before) as (keyof SecurityPolicy)[]).filter((key) => before[key] !== after[key]).map((key) => `${key} ${before[key]} → ${after[key]}`);
}
