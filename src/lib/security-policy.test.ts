import { describe, expect, it } from "vitest";
import { makeT } from "./i18n";
import {
  DEFAULT_SECURITY_POLICY,
  SECURITY_POLICY_LIMITS,
  changedPolicyValues,
  normalizePolicy,
  securityPolicySchema,
  sessionSeconds,
} from "./security-policy";

const t = makeT("en");

describe("the default security policy", () => {
  it("is the standard's: five wrong passwords, fifteen minutes, thirty days, ten idle minutes, a day for a temporary password", () => {
    expect(DEFAULT_SECURITY_POLICY).toEqual({ lockAttempts: 5, lockMinutes: 15, sessionDays: 30, idleMinutes: 10, tempPasswordHours: 24 });
  });

  it("lies inside the limits an administrator may choose from", () => {
    for (const key of Object.keys(DEFAULT_SECURITY_POLICY) as (keyof typeof DEFAULT_SECURITY_POLICY)[]) {
      const [min, max] = SECURITY_POLICY_LIMITS[key];
      expect(DEFAULT_SECURITY_POLICY[key]).toBeGreaterThanOrEqual(min);
      expect(DEFAULT_SECURITY_POLICY[key]).toBeLessThanOrEqual(max);
    }
  });
});

describe("normalizePolicy", () => {
  it("uses the standard's values when nothing is stored", () => {
    expect(normalizePolicy(null)).toEqual(DEFAULT_SECURITY_POLICY);
    expect(normalizePolicy(undefined)).toEqual(DEFAULT_SECURITY_POLICY);
  });

  it("keeps stored values that are inside the limits", () => {
    const stored = { lockAttempts: 3, lockMinutes: 60, sessionDays: 7, idleMinutes: 0, tempPasswordHours: 48 };
    expect(normalizePolicy(stored)).toEqual(stored);
  });

  it("falls back value by value when a stored one is outside the limits or not a whole number", () => {
    expect(normalizePolicy({ lockAttempts: 0, lockMinutes: 20, sessionDays: 9999, idleMinutes: -1 })).toEqual({ lockAttempts: 5, lockMinutes: 20, sessionDays: 30, idleMinutes: 10, tempPasswordHours: 24 });
    expect(normalizePolicy({ lockAttempts: 4.5, lockMinutes: Number.NaN })).toEqual(DEFAULT_SECURITY_POLICY);
  });
});

describe("securityPolicySchema", () => {
  const parse = (values: Record<string, string>) => securityPolicySchema(t).safeParse({ idleMinutes: "10", tempPasswordHours: "24", ...values });

  it("reads whole numbers typed into the form", () => {
    expect(parse({ lockAttempts: " 5 ", lockMinutes: "15", sessionDays: "30" }).data).toEqual({ lockAttempts: 5, lockMinutes: 15, sessionDays: 30, idleMinutes: 10, tempPasswordHours: 24 });
  });

  it("refuses a value outside the limits, saying what the limits are", () => {
    const result = parse({ lockAttempts: "2", lockMinutes: "15", sessionDays: "30" });
    expect(result.success).toBe(false);
    expect(result.error?.issues[0].path).toEqual(["lockAttempts"]);
    expect(result.error?.issues[0].message).toBe("Must be a whole number from 3 to 10");
    expect(parse({ lockAttempts: "5", lockMinutes: "0", sessionDays: "30" }).success).toBe(false);
    expect(parse({ lockAttempts: "5", lockMinutes: "15", sessionDays: "366" }).success).toBe(false);
  });

  it("lets idle logout be turned off with 0, and refuses 1, which would sign people out as the warning ends", () => {
    const base = { lockAttempts: "5", lockMinutes: "15", sessionDays: "30" };
    expect(parse({ ...base, idleMinutes: "0" }).data?.idleMinutes).toBe(0);
    expect(parse({ ...base, idleMinutes: "2" }).success).toBe(true);
    const one = parse({ ...base, idleMinutes: "1" });
    expect(one.success).toBe(false);
    expect(one.error?.issues[0].message).toBe("Use 0 to turn it off, or 2 minutes or more");
    expect(parse({ ...base, idleMinutes: "481" }).success).toBe(false);
  });

  it("keeps a temporary password between one hour and a week", () => {
    const base = { lockAttempts: "5", lockMinutes: "15", sessionDays: "30" };
    expect(parse({ ...base, tempPasswordHours: "1" }).success).toBe(true);
    expect(parse({ ...base, tempPasswordHours: "168" }).success).toBe(true);
    expect(parse({ ...base, tempPasswordHours: "0" }).success).toBe(false);
    expect(parse({ ...base, tempPasswordHours: "169" }).success).toBe(false);
  });

  it("refuses anything that is not a whole number", () => {
    for (const bad of ["", "abc", "5.5", "-5", "1e2", "5 minutes"]) {
      expect(parse({ lockAttempts: bad, lockMinutes: "15", sessionDays: "30" }).success).toBe(false);
    }
  });
});

describe("sessionSeconds and changedPolicyValues", () => {
  it("turns the session lifetime into seconds", () => {
    expect(sessionSeconds({ sessionDays: 30 })).toBe(2_592_000);
    expect(sessionSeconds({ sessionDays: 1 })).toBe(86_400);
  });

  it("lists only the values that changed, old and new, for the change log", () => {
    expect(changedPolicyValues(DEFAULT_SECURITY_POLICY, DEFAULT_SECURITY_POLICY)).toEqual([]);
    expect(changedPolicyValues(DEFAULT_SECURITY_POLICY, { lockAttempts: 5, lockMinutes: 30, sessionDays: 7, idleMinutes: 0, tempPasswordHours: 24 })).toEqual([
      "lockMinutes 15 → 30",
      "sessionDays 30 → 7",
      "idleMinutes 10 → 0",
    ]);
  });
});
