import { describe, expect, it } from "vitest";
import { SECURITY_EVENTS, TOASTS, isSecurityEvent, isToastKey, notificationText } from "./notifications";

const createdAt = new Date("2026-12-03T03:00:00.000Z");
const base = { device: "Chrome · Windows", ip: "10.0.4.36", detail: null, createdAt };

describe("notificationText", () => {
  it("has a line in all three languages for every event", () => {
    for (const event of SECURITY_EVENTS) {
      for (const lang of ["th", "lo", "en"] as const) {
        const text = notificationText({ ...base, event, detail: "2" }, lang);
        expect(text.trim()).not.toBe("");
        expect(text).not.toContain("undefined");
        expect(text).not.toContain("NaN");
      }
    }
  });

  it("says where a sign-in came from", () => {
    const text = notificationText({ ...base, event: "login_success" }, "lo");
    expect(text).toContain("ເຂົ້າສູ່ລະບົບສຳເລັດ");
    expect(text).toContain("Chrome · Windows");
    expect(text).toContain("10.0.4.36");
  });

  it("leaves the device out when it is not known, without a stray separator", () => {
    expect(notificationText({ event: "login_success", device: null, ip: null, detail: null, createdAt }, "en")).toMatch(/^Signed in · /);
  });

  it("says how many devices a password change signed out, in the standard's Lao wording", () => {
    const text = notificationText({ ...base, event: "password_changed", detail: "3" }, "lo");
    expect(text).toContain("ລະຫັດຜ່ານຂອງທ່ານຖືກປ່ຽນ");
    expect(text).toContain("ອອກລະບົບ 3 ອຸປະກອນ");
    expect(text).toContain("ບໍ່ແມ່ນທ່ານ? ຕິດຕໍ່ Admin");
    expect(notificationText({ ...base, event: "password_changed", detail: "1" }, "en")).toContain("1 device signed out");
  });

  it("says when a locked account opens again, as a time of day", () => {
    const text = notificationText({ ...base, event: "account_locked", detail: "2026-12-03T03:15:00.000Z" }, "lo");
    expect(text).toContain("ບັນຊີຖືກລັອກຊົ່ວຄາວ ເນື່ອງຈາກໃສ່ລະຫັດຜິດຫຼາຍຄັ້ງ");
    expect(text).toContain("10:15");
  });

  it("still says the account was locked when the moment is missing or broken", () => {
    expect(notificationText({ ...base, event: "account_locked", detail: null }, "en")).toBe("The account was locked for a while after too many wrong passwords");
    expect(notificationText({ ...base, event: "account_locked", detail: "not a date" }, "en")).not.toContain("Invalid");
  });

  it("never shows nothing for an event it does not know", () => {
    expect(notificationText({ ...base, event: "something_new" }, "en")).toMatch(/^something_new · /);
  });
});

describe("events and toasts", () => {
  it("recognises its own events and nothing else", () => {
    expect(isSecurityEvent("login_success")).toBe(true);
    expect(isSecurityEvent("otp")).toBe(false);
  });

  it("uses the standard's Lao toasts", () => {
    expect(TOASTS.login.lo).toBe("ເຂົ້າລະບົບສຳເລັດແລ້ວ");
    expect(TOASTS.password.lo).toBe("ປ່ຽນລະຫັດຜ່ານສຳເລັດ");
    expect(isToastKey("login")).toBe(true);
    expect(isToastKey("nope")).toBe(false);
    expect(isToastKey(undefined)).toBe(false);
  });
});
