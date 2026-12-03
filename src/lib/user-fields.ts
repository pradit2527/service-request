// Validation of the user fields shared by the profile page and system management. Pure module.

import { z } from "zod";
import { PASSWORD_MAX_LENGTH, PASSWORD_MIN_LENGTH, PASSWORD_RULE_ERROR, checkPasswordRules } from "./password-rules";
import type { Translate } from "./i18n";

export function emailField(t: Translate) {
  return z
    .string()
    .trim()
    .toLowerCase()
    .pipe(z.email({ error: t("อีเมลไม่ถูกต้อง", "ອີເມວບໍ່ຖືກຕ້ອງ", "Invalid email address") }));
}

export function nameField(t: Translate) {
  return z
    .string()
    .trim()
    .min(1, { error: t("กรุณาระบุชื่อ", "ກະລຸນາລະບຸຊື່", "Please enter a name") })
    .max(100, { error: t("ชื่อยาวเกิน 100 ตัวอักษร", "ຊື່ຍາວເກີນ 100 ຕົວອັກສອນ", "Name must be 100 characters or fewer") });
}

export function departmentField(t: Translate) {
  return z
    .string()
    .trim()
    .max(100, { error: t("ชื่อแผนกยาวเกิน 100 ตัวอักษร", "ຊື່ພະແນກຍາວເກີນ 100 ຕົວອັກສອນ", "Department name must be 100 characters or fewer") });
}

export function phoneField(t: Translate) {
  return z
    .string()
    .trim()
    .max(30, { error: t("เบอร์โทรยาวเกิน 30 ตัวอักษร", "ເບີໂທຍາວເກີນ 30 ຕົວອັກສອນ", "Phone number must be 30 characters or fewer") })
    .refine((v) => v === "" || /^[0-9+\-()\s#.]+$/.test(v), {
      error: t("เบอร์โทรมีอักขระที่ไม่ถูกต้อง", "ເບີໂທມີຕົວອັກສອນທີ່ບໍ່ຖືກຕ້ອງ", "Phone number contains invalid characters"),
    });
}

/**
 * A new password, by the rules of password-rules.ts: at least 8 characters, lower and upper case, a digit and a symbol.
 * Not trimmed: spaces are allowed, and what was typed is what is stored (after normalisation when hashing).
 * "Not the same as the old one" needs the old password, so the action that has it checks that rule.
 */
export function passwordField(t: Translate) {
  const rule = (key: "case" | "digit" | "symbol") => ({
    check: (value: string) => checkPasswordRules(value)[key],
    message: { error: t(PASSWORD_RULE_ERROR[key]) },
  });
  return z
    .string()
    .min(PASSWORD_MIN_LENGTH, { error: t(PASSWORD_RULE_ERROR.length) })
    .max(PASSWORD_MAX_LENGTH, { error: t("รหัสผ่านยาวเกิน 128 ตัวอักษร", "ລະຫັດຜ່ານຍາວເກີນ 128 ຕົວອັກສອນ", "Password must be 128 characters or fewer") })
    .refine(rule("case").check, rule("case").message)
    .refine(rule("digit").check, rule("digit").message)
    .refine(rule("symbol").check, rule("symbol").message);
}
