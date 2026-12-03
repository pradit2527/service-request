import { describe, expect, it } from "vitest";
import {
  PASSWORD_RULES,
  PASSWORD_RULE_ERROR,
  PASSWORD_RULE_LABEL,
  checkPasswordRules,
  failedPasswordRules,
  meetsPasswordRules,
  passwordStrength,
} from "./password-rules";

describe("checkPasswordRules", () => {
  it("passes every rule for a password with both cases, a digit and a symbol", () => {
    expect(checkPasswordRules("Magic@2026")).toEqual({ length: true, case: true, digit: true, symbol: true, different: true });
    expect(meetsPasswordRules("Magic@2026")).toBe(true);
  });

  it("fails the case rule for the standard's own example, magic@2026", () => {
    expect(failedPasswordRules("magic@2026")).toEqual(["case"]);
    expect(failedPasswordRules("MAGIC@2026")).toEqual(["case"]);
  });

  it("fails one rule at a time: length, digit, symbol", () => {
    expect(failedPasswordRules("Ma@2026")).toEqual(["length"]);
    expect(failedPasswordRules("Magic@abcd")).toEqual(["digit"]);
    expect(failedPasswordRules("Magic12026")).toEqual(["symbol"]);
  });

  it("has no rule that asks for twelve characters: eight is enough", () => {
    expect(meetsPasswordRules("Aa1!aaaa")).toBe(true);
    expect(PASSWORD_RULES).toEqual(["length", "case", "digit", "symbol", "different"]);
  });

  it("refuses the password that is being replaced, when the form knows it", () => {
    expect(failedPasswordRules("Magic@2026", "Magic@2026")).toEqual(["different"]);
    expect(failedPasswordRules("Magic@2026", "Other@2026")).toEqual([]);
    expect(failedPasswordRules("Magic@2026", "")).toEqual([]);
  });

  it("counts letters of any script for the case rule, and any punctuation or symbol for the symbol rule", () => {
    expect(checkPasswordRules("Élan-vital9").case).toBe(true);
    expect(checkPasswordRules("รหัสผ่านของฉัน2026").case).toBe(false);
    for (const symbol of ["!", "@", "#", "?", "-", "_", "+", "=", "฿"]) expect(checkPasswordRules(`Aa1${symbol}`).symbol).toBe(true);
    expect(checkPasswordRules("Aa1 bc").symbol).toBe(false);
  });

  it("refuses a password longer than the limit even when every row passes", () => {
    expect(meetsPasswordRules(`Aa1!${"x".repeat(125)}`)).toBe(false);
  });

  it("treats an empty field as not passing anything", () => {
    expect(failedPasswordRules("")).toEqual(["length", "case", "digit", "symbol", "different"]);
  });
});

describe("passwordStrength", () => {
  it("is strong only when all four rules about the password itself pass, and medium with one missing", () => {
    expect(passwordStrength("")).toBe("empty");
    expect(passwordStrength("Magic@2026")).toBe("strong");
    expect(passwordStrength("Magic@abcd")).toBe("medium");
    expect(passwordStrength("magic@2026")).toBe("medium");
    expect(passwordStrength("magic2026")).toBe("weak");
    expect(passwordStrength("abc")).toBe("weak");
  });
});

describe("the checklist texts", () => {
  it("have a row and an error line for every rule, in all three languages", () => {
    for (const rule of PASSWORD_RULES) {
      for (const lang of ["th", "lo", "en"] as const) {
        expect(PASSWORD_RULE_LABEL[rule][lang].trim()).not.toBe("");
        expect(PASSWORD_RULE_ERROR[rule][lang].trim()).not.toBe("");
      }
    }
  });

  it("use the standard's Lao wording for the rows it gives", () => {
    expect(PASSWORD_RULE_LABEL.case.lo).toBe("ມີທັງໂຕນ້ອຍ ແລະ ໂຕໃຫຍ່");
    expect(PASSWORD_RULE_LABEL.digit.lo).toBe("ມີຕົວເລກ");
  });
});
