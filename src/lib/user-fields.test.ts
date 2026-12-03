import { describe, expect, it } from "vitest";
import { makeT } from "./i18n";
import { departmentField, emailField, nameField, passwordField, phoneField } from "./user-fields";

const t = makeT("en");

describe("emailField", () => {
  it("trims and lower-cases the address, so the same person cannot be registered twice with different spelling", () => {
    expect(emailField(t).parse("  A@AIDC.test ")).toBe("a@aidc.test");
  });

  it("rejects something that is not an email address", () => {
    expect(emailField(t).safeParse("abc").success).toBe(false);
    expect(emailField(t).safeParse("").success).toBe(false);
  });
});

describe("nameField", () => {
  it("needs at least one visible character and at most 100", () => {
    expect(nameField(t).safeParse("   ").success).toBe(false);
    expect(nameField(t).safeParse("Decha Ning").success).toBe(true);
    expect(nameField(t).safeParse("x".repeat(101)).success).toBe(false);
  });
});

describe("departmentField and phoneField", () => {
  it("accept an empty value and limit the length", () => {
    expect(departmentField(t).safeParse("").success).toBe(true);
    expect(departmentField(t).safeParse("x".repeat(101)).success).toBe(false);
    expect(phoneField(t).safeParse("").success).toBe(true);
    expect(phoneField(t).safeParse("x".repeat(31)).success).toBe(false);
  });

  it("accept a normal phone number and refuse letters", () => {
    expect(phoneField(t).safeParse("+856 20 5555-1234").success).toBe(true);
    expect(phoneField(t).safeParse("call me").success).toBe(false);
  });
});

describe("passwordField", () => {
  it("accepts a password with lower case, upper case, a digit and a symbol, from eight to a hundred and twenty-eight characters", () => {
    expect(passwordField(t).safeParse("Magic@2026").success).toBe(true);
    expect(passwordField(t).safeParse("Aa1!aaaa").success).toBe(true);
    expect(passwordField(t).safeParse("My pass word 9!").success).toBe(true);
    expect(passwordField(t).safeParse(`Aa1!${"x".repeat(124)}`).success).toBe(true);
  });

  it("refuses a short or very long password, with a message that says what is wrong", () => {
    const short = passwordField(t).safeParse("Aa1!aaa");
    expect(short.success).toBe(false);
    expect(short.error?.issues[0].message).toBe("Password must be at least 8 characters");
    const long = passwordField(t).safeParse(`Aa1!${"x".repeat(125)}`);
    expect(long.success).toBe(false);
    expect(long.error?.issues[0].message).toBe("Password must be 128 characters or fewer");
  });

  it("refuses a password without both cases, without a digit or without a symbol, naming the rule", () => {
    const first = (value: string) => passwordField(t).safeParse(value).error?.issues[0].message;
    expect(first("magic@2026")).toBe("Password must have both lower-case and upper-case letters");
    expect(first("MAGIC@2026")).toBe("Password must have both lower-case and upper-case letters");
    expect(first("Magic@abcd")).toBe("Password must have a digit");
    expect(first("Magic12026")).toBe("Password must have a symbol, such as ! @ # ?");
    expect(first("12345678")).toBe("Password must have both lower-case and upper-case letters");
  });

  it("does not trim: spaces at the ends are part of the password", () => {
    expect(passwordField(t).parse("  Pass word 1!  ")).toBe("  Pass word 1!  ");
    expect(passwordField(t).safeParse("        ").success).toBe(false);
  });
});
