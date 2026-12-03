// What a new password must be (ATECH Auth Standard R6 and R21). Pure module, used by the server's validation and by
// the checklist under every new-password field, so both always agree.

import { l, type Localized } from "./i18n";

export const PASSWORD_MIN_LENGTH = 8;
export const PASSWORD_MAX_LENGTH = 128;

/** The rows of the checklist, in the order they are shown. */
export const PASSWORD_RULES = ["length", "case", "digit", "symbol", "different"] as const;
export type PasswordRule = (typeof PASSWORD_RULES)[number];

/**
 * Which rules `value` meets. `previous` is the password being replaced when the form knows it (the current or the
 * temporary one the person just typed); without it the last rule passes here and the server decides.
 */
export function checkPasswordRules(value: string, previous?: string): Record<PasswordRule, boolean> {
  return {
    length: [...value].length >= PASSWORD_MIN_LENGTH,
    case: /\p{Lu}/u.test(value) && /\p{Ll}/u.test(value),
    digit: /[0-9]/.test(value),
    symbol: /[\p{P}\p{S}]/u.test(value),
    different: value !== "" && (previous === undefined || previous === "" || value !== previous),
  };
}

export function failedPasswordRules(value: string, previous?: string): PasswordRule[] {
  const checks = checkPasswordRules(value, previous);
  return PASSWORD_RULES.filter((rule) => !checks[rule]);
}

export function meetsPasswordRules(value: string, previous?: string): boolean {
  return failedPasswordRules(value, previous).length === 0 && [...value].length <= PASSWORD_MAX_LENGTH;
}

export type PasswordStrength = "empty" | "weak" | "medium" | "strong";

/** For the strength bar: all four rules about the password itself is strong, one missing is medium, less is weak. */
export function passwordStrength(value: string): PasswordStrength {
  if (value === "") return "empty";
  const checks = checkPasswordRules(value);
  const met = [checks.length, checks.case, checks.digit, checks.symbol].filter(Boolean).length;
  return met === 4 ? "strong" : met === 3 ? "medium" : "weak";
}

export const PASSWORD_STRENGTH_LABEL: Record<Exclude<PasswordStrength, "empty">, Localized> = {
  weak: l("อ่อน", "ອ່ອນ", "Weak"),
  medium: l("ปานกลาง", "ປານກາງ", "Medium"),
  strong: l("แข็งแรง", "ແຂງແຮງ", "Strong"),
};

/** The checklist rows. */
export const PASSWORD_RULE_LABEL: Record<PasswordRule, Localized> = {
  length: l("อย่างน้อย 8 ตัว", "ຢ່າງໜ້ອຍ 8 ຕົວ", "At least 8 characters"),
  case: l("มีทั้งตัวเล็กและตัวใหญ่", "ມີທັງໂຕນ້ອຍ ແລະ ໂຕໃຫຍ່", "Both lower-case and upper-case letters"),
  digit: l("มีตัวเลข", "ມີຕົວເລກ", "A digit"),
  symbol: l("มีสัญลักษณ์", "ມີສັນຍາລັກ", "A symbol"),
  different: l("ไม่ซ้ำรหัสเดิมหรือรหัสชั่วคราว", "ບໍ່ຊ້ຳລະຫັດເກົ່າ ຫຼື ລະຫັດຊົ່ວຄາວ", "Not the old or the temporary password"),
};

/** The one line shown under the field for the first rule that fails, and the server's answer for the same rule. */
export const PASSWORD_RULE_ERROR: Record<PasswordRule, Localized> = {
  length: l("รหัสผ่านต้องมีอย่างน้อย 8 ตัวอักษร", "ລະຫັດຜ່ານຕ້ອງມີຢ່າງໜ້ອຍ 8 ຕົວອັກສອນ", "Password must be at least 8 characters"),
  case: l(
    "รหัสผ่านต้องมีทั้งตัวพิมพ์เล็กและตัวพิมพ์ใหญ่",
    "ລະຫັດຜ່ານຕ້ອງມີທັງໂຕນ້ອຍ ແລະ ໂຕໃຫຍ່",
    "Password must have both lower-case and upper-case letters",
  ),
  digit: l("รหัสผ่านต้องมีตัวเลข", "ລະຫັດຜ່ານຕ້ອງມີຕົວເລກ", "Password must have a digit"),
  symbol: l("รหัสผ่านต้องมีสัญลักษณ์ เช่น ! @ # ?", "ລະຫັດຜ່ານຕ້ອງມີສັນຍາລັກ ເຊັ່ນ ! @ # ?", "Password must have a symbol, such as ! @ # ?"),
  different: l("รหัสผ่านใหม่ต้องไม่เหมือนรหัสเดิม", "ລະຫັດຜ່ານໃໝ່ຕ້ອງບໍ່ຄືລະຫັດເກົ່າ", "The new password must be different from the current one"),
};
