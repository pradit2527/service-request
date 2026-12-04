// Rules for system management that need no database access, so they can be unit-tested.

import { l, type Localized } from "./i18n";

/** How many records point at a user. A user with any of these cannot be deleted, only deactivated. */
export type UserReferenceCounts = {
  requests: number;
  comments: number;
  events: number;
  articles: number;
  // These relations would only be cleared (SetNull), but that would leave requests without an owner.
  assigned: number;
  approvals: number;
  decided: number;
  deleted: number;
  // The change log keeps pointing at whoever made each change.
  audits: number;
};

const REFERENCE_ORDER: (keyof UserReferenceCounts)[] = [
  "requests",
  "comments",
  "events",
  "articles",
  "assigned",
  "approvals",
  "decided",
  "deleted",
  "audits",
];

export const USER_REFERENCE_LABEL: Record<keyof UserReferenceCounts, Localized> = {
  requests: l("คำขอที่ยื่น", "ຄຳຂໍທີ່ຍື່ນ", "requests submitted"),
  comments: l("ข้อความที่เขียน", "ຂໍ້ຄວາມທີ່ຂຽນ", "messages written"),
  events: l("ประวัติการดำเนินการ", "ປະຫວັດການດຳເນີນການ", "activity entries"),
  articles: l("บทความที่เขียน", "ບົດຄວາມທີ່ຂຽນ", "articles written"),
  assigned: l("คำขอที่เป็นผู้รับผิดชอบ", "ຄຳຂໍທີ່ເປັນຜູ້ຮັບຜິດຊອບ", "requests assigned to them"),
  approvals: l("คำขอที่เป็นผู้อนุมัติ", "ຄຳຂໍທີ່ເປັນຜູ້ອະນຸມັດ", "requests they approve"),
  decided: l("คำขอที่เคยพิจารณา", "ຄຳຂໍທີ່ເຄີຍພິຈາລະນາ", "requests they decided"),
  deleted: l("คำขอที่เคยลบ", "ຄຳຂໍທີ່ເຄີຍລຶບ", "requests they deleted"),
  audits: l("รายการในบันทึกการเปลี่ยนแปลง", "ລາຍການໃນບັນທຶກການປ່ຽນແປງ", "entries in the change log"),
};

/** The kinds of history that stop a user being deleted, in a fixed order. Empty means the user can be deleted. */
export function userDeletionBlockers(counts: UserReferenceCounts): (keyof UserReferenceCounts)[] {
  return REFERENCE_ORDER.filter((key) => counts[key] > 0);
}

/** The request fields a system manager can edit (the approver is changed separately). */
export const EDITABLE_REQUEST_FIELDS = ["title", "description", "priority", "neededBy", "requestedForName"] as const;

export const REQUEST_EDIT_FIELD_LABEL: Record<(typeof EDITABLE_REQUEST_FIELDS)[number], Localized> = {
  title: l("หัวข้อ", "ຫົວຂໍ້", "subject"),
  description: l("เหตุผล", "ເຫດຜົນ", "reason"),
  priority: l("ความสำคัญ", "ຄວາມສຳຄັນ", "priority"),
  neededBy: l("วันที่ต้องการใช้งาน", "ວັນທີທີ່ຕ້ອງການໃຊ້ງານ", "needed-by date"),
  requestedForName: l("ผู้ใช้งานจริง", "ຜູ້ໃຊ້ງານຈິງ", "actual user"),
};

/**
 * Everything the full request editor of system management can change, including what the quick edit of the
 * reports leaves alone. `comment` and `commentDeleted` mark a message edited or removed by a system manager.
 */
export const ADMIN_REQUEST_FIELDS = [...EDITABLE_REQUEST_FIELDS, "type", "details", "requester", "comment", "commentDeleted"] as const;

export const ADMIN_REQUEST_FIELD_LABEL: Record<(typeof ADMIN_REQUEST_FIELDS)[number], Localized> = {
  ...REQUEST_EDIT_FIELD_LABEL,
  type: l("ประเภทคำขอ", "ປະເພດຄຳຂໍ", "request type"),
  details: l("ข้อมูลเฉพาะประเภท", "ຂໍ້ມູນສະເພາະປະເພດ", "type-specific details"),
  requester: l("ผู้ขอ", "ຜູ້ຂໍ", "requester"),
  comment: l("แก้ไขข้อความ", "ແກ້ໄຂຂໍ້ຄວາມ", "a message edited"),
  commentDeleted: l("ลบข้อความ", "ລຶບຂໍ້ຄວາມ", "a message deleted"),
};

export function isAdminRequestField(key: string): key is (typeof ADMIN_REQUEST_FIELDS)[number] {
  return (ADMIN_REQUEST_FIELDS as readonly string[]).includes(key);
}

export type CounterProblem = "not-a-number" | "negative" | "below-current" | "too-large";

export const COUNTER_PROBLEM_LABEL: Record<CounterProblem, Localized> = {
  "not-a-number": l("กรุณากรอกตัวเลข", "ກະລຸນາກອກຕົວເລກ", "Please enter a number"),
  negative: l("ค่าต้องไม่ติดลบ", "ຄ່າຕ້ອງບໍ່ຕິດລົບ", "The value cannot be negative"),
  "below-current": l(
    "ลดค่าตัวนับต่ำกว่าค่าปัจจุบันไม่ได้ เพราะเลขที่คำขอจะซ้ำกับที่ออกไปแล้ว",
    "ຫຼຸດຄ່າຕົວນັບຕ່ຳກວ່າຄ່າປັດຈຸບັນບໍ່ໄດ້ ເພາະເລກທີ່ຄຳຂໍຈະຊ້ຳກັບທີ່ອອກໄປແລ້ວ",
    "The counter cannot go below its current value: request numbers already issued would be reused",
  ),
  "too-large": l("ค่าต้องไม่เกิน 999,999", "ຄ່າຕ້ອງບໍ່ເກີນ 999,999", "The value must be 999,999 or less"),
};

export const MAX_COUNTER_VALUE = 999_999;

/** Ended sessions and read notifications older than this are cleared by the housekeeping buttons of system data. */
export const PURGE_AFTER_DAYS = 90;

/**
 * Whether a running number (the request counter) may be set to `input`, or why not. It may only go up: a lower value
 * would make the next request number one that was already issued.
 */
export function counterProblem(current: number, input: string): CounterProblem | null {
  if (!/^\d+$/.test(input.trim())) return "not-a-number";
  const value = Number(input);
  if (value < 0) return "negative";
  if (value > MAX_COUNTER_VALUE) return "too-large";
  if (value < current) return "below-current";
  return null;
}

/** The keys whose value differs between `before` and `after`, in the order of `keys`. Values are compared with `!==`. */
export function changedFields<K extends string>(before: Record<K, unknown>, after: Record<K, unknown>, keys: readonly K[]): K[] {
  return keys.filter((key) => before[key] !== after[key]);
}

/**
 * The value the approver dropdown of the request edit form starts on: the current approver while they can
 * still be chosen, otherwise "" ("keep the current approver"). Without the fallback the browser would
 * select the first manager in the list and saving any other field would silently reassign the request.
 */
export function approverFormValue(currentApproverId: string, choices: { id: string }[]): string {
  return choices.some((choice) => choice.id === currentApproverId) ? currentApproverId : "";
}

/**
 * The display name to store when someone signs in with Google, or `undefined` to leave it as it is.
 * The Google name is used the first time only; after that the administrators own the name.
 */
export type SignInAccess = "ok" | "domain" | "inactive" | "conflict";

/**
 * May this verified Google account sign in? A registered user may, from any email domain (a Gmail address that an
 * administrator added, for example). An unregistered one may only when its email is allowed (`domainAllowed`), and
 * then the account is created on the spot. A deactivated user, or an email linked to another Google account, may not.
 */
export function signInAccess(input: {
  domainAllowed: boolean;
  existing: { isActive: boolean; googleSub: string | null } | null;
  sub: string;
}): SignInAccess {
  const { domainAllowed, existing, sub } = input;
  if (!existing) return domainAllowed ? "ok" : "domain";
  if (!existing.isActive) return "inactive";
  if (existing.googleSub && existing.googleSub !== sub) return "conflict";
  return "ok";
}

export function profileNameOnSignIn(existing: { googleSub: string | null } | null, googleName: string): string | undefined {
  return existing?.googleSub ? undefined : googleName;
}
