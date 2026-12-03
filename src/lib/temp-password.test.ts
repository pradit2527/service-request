import { describe, expect, it } from "vitest";
import { makeT } from "./i18n";
import { meetsPasswordRules } from "./password-rules";
import { GENERATED_PASSWORD_ALPHABET, TEMPORARY_PASSWORD_LENGTH, generateTemporaryPassword } from "./temp-password";
import { passwordField } from "./user-fields";

const t = makeT("en");

describe("generateTemporaryPassword", () => {
  it("makes a password that is long enough for the rules", () => {
    const password = generateTemporaryPassword();
    expect(password).toHaveLength(TEMPORARY_PASSWORD_LENGTH);
    expect(passwordField(t).safeParse(password).success).toBe(true);
  });

  it("uses only characters that cannot be mistaken for each other when read out", () => {
    for (let i = 0; i < 50; i++) {
      const password = generateTemporaryPassword();
      expect([...password].every((char) => GENERATED_PASSWORD_ALPHABET.includes(char))).toBe(true);
      expect(password).not.toMatch(/[0O1lI]/);
    }
  });

  it("always has a lower-case letter, an upper-case letter, a digit and a symbol", () => {
    for (let i = 0; i < 200; i++) {
      const password = generateTemporaryPassword();
      expect(meetsPasswordRules(password)).toBe(true);
    }
  });

  it("gives a different password every time", () => {
    const seen = new Set(Array.from({ length: 50 }, () => generateTemporaryPassword()));
    expect(seen.size).toBe(50);
  });

  it("reaches every character of the alphabet and none outside it", () => {
    // A small fixed generator of bytes instead of the real one, so the test gives the same answer every time.
    let seed = 0x2f6e2b1;
    const seeded = (buffer: Uint8Array) => {
      for (let i = 0; i < buffer.length; i++) {
        seed ^= seed << 13;
        seed ^= seed >>> 17;
        seed ^= seed << 5;
        buffer[i] = seed & 0xff;
      }
      return buffer;
    };
    const all = Array.from({ length: 400 }, () => generateTemporaryPassword(TEMPORARY_PASSWORD_LENGTH, seeded)).join("");
    expect(new Set(all).size).toBe(GENERATED_PASSWORD_ALPHABET.length);
    expect([...all].every((char) => GENERATED_PASSWORD_ALPHABET.includes(char))).toBe(true);
  });

  it("throws away bytes from the uneven tail instead of wrapping them round, so no character is favoured", () => {
    // The first buffer is all 255, which lies in the uneven tail of the first picks: those bytes are skipped and more are asked for.
    let calls = 0;
    const stuckThenFine = (buffer: Uint8Array) => {
      calls += 1;
      buffer.fill(calls === 1 ? 255 : 7);
      return buffer;
    };
    const password = generateTemporaryPassword(TEMPORARY_PASSWORD_LENGTH, stuckThenFine);
    expect(calls).toBeGreaterThan(1);
    expect(password).toHaveLength(TEMPORARY_PASSWORD_LENGTH);
  });
});
