// Security notifications (ATECH Auth Standard, section 4): which events exist and what each says. Pure module.
// Every event goes through one sender (notify.ts). Today it writes the in-app notification; WhatsApp, SMS and email
// have no provider yet and plug into that one place. A notification never carries a password, a code or an OTP.

import { INTL_LOCALE, l, makeT, type Lang } from "./i18n";
import { formatDateTime } from "./labels";

export const SECURITY_EVENTS = ["login_success", "password_changed", "account_locked", "password_reset_by_admin", "sessions_signed_out"] as const;
export type SecurityEvent = (typeof SECURITY_EVENTS)[number];

export function isSecurityEvent(value: string): value is SecurityEvent {
  return (SECURITY_EVENTS as readonly string[]).includes(value);
}

/** What is stored with a notification. `detail` is a small value the text needs: a count, or a moment (ISO). */
export type NotificationData = { event: string; device: string | null; ip: string | null; detail: string | null; createdAt: Date };

function clock(iso: string | null, lang: Lang): string {
  const date = iso ? new Date(iso) : null;
  if (!date || Number.isNaN(date.getTime())) return "";
  return new Intl.DateTimeFormat(INTL_LOCALE[lang], { hour: "2-digit", minute: "2-digit", hour12: false, timeZone: "Asia/Bangkok" }).format(date);
}

/** The line shown in "recent activity", in the reader's language. An unknown event shows its name, never nothing. */
export function notificationText(item: NotificationData, lang: Lang): string {
  const t = makeT(lang);
  const when = formatDateTime(item.createdAt, lang);
  const where = [item.device, item.ip].filter(Boolean).join(" · ");
  const from = where ? ` · ${where}` : "";
  const count = Number(item.detail ?? "0") || 0;
  switch (item.event) {
    case "login_success":
      return t(`เข้าสู่ระบบสำเร็จ${from} · ${when}`, `ເຂົ້າສູ່ລະບົບສຳເລັດ${from} · ${when}`, `Signed in${from} · ${when}`);
    case "password_changed":
      return t(
        `รหัสผ่านของคุณถูกเปลี่ยน ${when} · ออกจากระบบ ${count} อุปกรณ์ · ไม่ใช่คุณ? ติดต่อ Admin`,
        `ລະຫັດຜ່ານຂອງທ່ານຖືກປ່ຽນ ${when} · ອອກລະບົບ ${count} ອຸປະກອນ · ບໍ່ແມ່ນທ່ານ? ຕິດຕໍ່ Admin`,
        `Your password was changed ${when} · ${count} ${count === 1 ? "device" : "devices"} signed out · Not you? Contact the Admin`,
      );
    case "account_locked": {
      const until = clock(item.detail, lang);
      const again = until ? t(` · ลองใหม่ได้ ${until}`, ` · ລອງໃໝ່ໄດ້ ${until}`, ` · try again at ${until}`) : "";
      return t(
        `บัญชีถูกล็อกชั่วคราวเนื่องจากใส่รหัสผิดหลายครั้ง${again}`,
        `ບັນຊີຖືກລັອກຊົ່ວຄາວ ເນື່ອງຈາກໃສ່ລະຫັດຜິດຫຼາຍຄັ້ງ${again}`,
        `The account was locked for a while after too many wrong passwords${again}`,
      );
    }
    case "password_reset_by_admin":
      return t(
        "Admin รีเซ็ตรหัสผ่านของคุณ — ต้องตั้งรหัสใหม่เมื่อเข้าสู่ระบบ",
        "Admin ຣີເຊັດລະຫັດຜ່ານຂອງທ່ານ — ຕ້ອງຕັ້ງລະຫັດໃໝ່ເມື່ອເຂົ້າສູ່ລະບົບ",
        "The Admin reset your password — you must set a new one when you sign in",
      );
    case "sessions_signed_out":
      return t(
        `ออกจากระบบ ${count} อุปกรณ์อื่นแล้ว · ${when}`,
        `ອອກລະບົບ ${count} ອຸປະກອນອື່ນແລ້ວ · ${when}`,
        `${count} other ${count === 1 ? "device" : "devices"} signed out · ${when}`,
      );
    default:
      return `${item.event} · ${when}`;
  }
}

/** The short green message shown once after an action (the standard's toasts). */
export const TOASTS = {
  login: l("เข้าระบบสำเร็จแล้ว", "ເຂົ້າລະບົບສຳເລັດແລ້ວ", "Signed in"),
  password: l("เปลี่ยนรหัสผ่านสำเร็จ", "ປ່ຽນລະຫັດຜ່ານສຳເລັດ", "Password changed"),
  password_set: l("ตั้งรหัสผ่านใหม่แล้ว", "ຕັ້ງລະຫັດຜ່ານໃໝ່ແລ້ວ", "New password set"),
} as const;
export type ToastKey = keyof typeof TOASTS;
export const TOAST_COOKIE = "sr_toast";

export function isToastKey(value: string | undefined): value is ToastKey {
  return value !== undefined && value in TOASTS;
}
