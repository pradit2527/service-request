import { describe, expect, it } from "vitest";
import {
  ATTEMPTS_LEFT_SHOWN_FROM,
  afterFailedLogin,
  attemptsLeftToShow,
  isLocked,
  lockMinutesLeft,
  sessionPredatesPasswordChange,
  tempPasswordExpiry,
  tempPasswordState,
} from "./login-rules";
import { DEFAULT_SECURITY_POLICY } from "./security-policy";

const now = new Date("2026-11-07T10:00:00.000Z");
const minutes = (n: number) => new Date(now.getTime() + n * 60_000);
const policy = DEFAULT_SECURITY_POLICY;

describe("afterFailedLogin", () => {
  it("counts a wrong password and leaves the account open until the limit is reached", () => {
    expect(afterFailedLogin(0, now, policy)).toEqual({ failedLoginCount: 1, lockedUntil: null });
    expect(afterFailedLogin(policy.lockAttempts - 2, now, policy)).toEqual({ failedLoginCount: policy.lockAttempts - 1, lockedUntil: null });
  });

  it("locks the account for a while on the last allowed mistake and starts counting afresh", () => {
    expect(afterFailedLogin(policy.lockAttempts - 1, now, policy)).toEqual({ failedLoginCount: 0, lockedUntil: minutes(policy.lockMinutes) });
  });

  it("allows five mistakes for fifteen minutes under the standard's policy", () => {
    expect(afterFailedLogin(4, now, policy).lockedUntil).toEqual(minutes(15));
    expect(afterFailedLogin(3, now, policy).lockedUntil).toBeNull();
  });

  it("follows whatever the policy says, not a fixed number", () => {
    const strict = { lockAttempts: 3, lockMinutes: 60 };
    expect(afterFailedLogin(1, now, strict)).toEqual({ failedLoginCount: 2, lockedUntil: null });
    expect(afterFailedLogin(2, now, strict)).toEqual({ failedLoginCount: 0, lockedUntil: minutes(60) });
  });
});

describe("attemptsLeftToShow", () => {
  it("says nothing after the first two wrong passwords", () => {
    expect(ATTEMPTS_LEFT_SHOWN_FROM).toBe(3);
    expect(attemptsLeftToShow(1, policy)).toBeNull();
    expect(attemptsLeftToShow(2, policy)).toBeNull();
  });

  it("says how many tries are left from the third wrong password on", () => {
    expect(attemptsLeftToShow(3, policy)).toBe(2);
    expect(attemptsLeftToShow(4, policy)).toBe(1);
  });

  it("says nothing once the account is locked, where the counter starts again at zero", () => {
    expect(attemptsLeftToShow(0, policy)).toBeNull();
    expect(attemptsLeftToShow(5, policy)).toBeNull();
  });

  it("never offers a try that the policy does not give", () => {
    expect(attemptsLeftToShow(3, { lockAttempts: 3, lockMinutes: 15 })).toBeNull();
    expect(attemptsLeftToShow(3, { lockAttempts: 10, lockMinutes: 15 })).toBe(7);
  });
});

describe("isLocked and lockMinutesLeft", () => {
  it("is locked until the moment the lock ends", () => {
    expect(isLocked(minutes(3), now)).toBe(true);
    expect(isLocked(minutes(0), now)).toBe(false);
    expect(isLocked(minutes(-1), now)).toBe(false);
    expect(isLocked(null, now)).toBe(false);
  });

  it("tells the person how long to wait, rounded up to whole minutes and never less than one", () => {
    expect(lockMinutesLeft(minutes(10), now)).toBe(10);
    expect(lockMinutesLeft(new Date(now.getTime() + 90_000), now)).toBe(2);
    expect(lockMinutesLeft(new Date(now.getTime() + 1_000), now)).toBe(1);
  });
});

describe("sessionPredatesPasswordChange", () => {
  const changedAt = new Date("2026-11-07T10:00:30.500Z");
  const seconds = (date: Date) => Math.floor(date.getTime() / 1000);

  it("ends a session that was opened before the password changed", () => {
    expect(sessionPredatesPasswordChange(seconds(changedAt) - 60, changedAt)).toBe(true);
    expect(sessionPredatesPasswordChange(seconds(changedAt) - 1, changedAt)).toBe(true);
  });

  it("keeps the session that was opened at the moment of the change (the person who changed it stays signed in)", () => {
    expect(sessionPredatesPasswordChange(seconds(changedAt), changedAt)).toBe(false);
    expect(sessionPredatesPasswordChange(seconds(changedAt) + 5, changedAt)).toBe(false);
  });

  it("keeps every session of someone whose password never changed", () => {
    expect(sessionPredatesPasswordChange(1, null)).toBe(false);
  });

  it("ends a session that carries no issue time once a password has been set", () => {
    expect(sessionPredatesPasswordChange(undefined, changedAt)).toBe(true);
    expect(sessionPredatesPasswordChange(undefined, null)).toBe(false);
  });
});

describe("a temporary password", () => {
  const hours = (n: number) => new Date(now.getTime() + n * 60 * 60_000);

  it("runs out after the hours the policy gives: a day by the standard", () => {
    expect(tempPasswordExpiry(now, DEFAULT_SECURITY_POLICY)).toEqual(hours(24));
    expect(tempPasswordExpiry(now, { tempPasswordHours: 1 })).toEqual(hours(1));
  });

  it("is none for someone who owes no password change", () => {
    expect(tempPasswordState({ mustChangePassword: false, tempPasswordExpiresAt: null }, now)).toBe("none");
    expect(tempPasswordState({ mustChangePassword: false, tempPasswordExpiresAt: hours(-1) }, now)).toBe("none");
  });

  it("is active until its time, and expired from that moment on", () => {
    expect(tempPasswordState({ mustChangePassword: true, tempPasswordExpiresAt: hours(1) }, now)).toBe("active");
    expect(tempPasswordState({ mustChangePassword: true, tempPasswordExpiresAt: now }, now)).toBe("expired");
    expect(tempPasswordState({ mustChangePassword: true, tempPasswordExpiresAt: hours(-1) }, now)).toBe("expired");
  });

  it("stays active when it was given before temporary passwords had an expiry time", () => {
    expect(tempPasswordState({ mustChangePassword: true, tempPasswordExpiresAt: null }, now)).toBe("active");
  });
});
