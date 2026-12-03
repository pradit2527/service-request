"use client";

import { useActionState, useState } from "react";
import { Copy, KeyRound } from "lucide-react";
import { resetUserPassword } from "@/app/actions/admin-users";
import { useT } from "@/components/lang-provider";
import { submitWithoutReset } from "@/lib/submit-without-reset";
import { btnPrimary, btnSecondary, errorTextClass } from "@/lib/ui";

/**
 * For an administrator: resets one user's password (ATECH Auth W-08 row 3). The system makes the temporary password;
 * nobody types it. It is shown once, here, for the administrator to copy and hand over: after that only its hash is
 * kept. It works for the time the security policy gives (24 hours by default) and must always be replaced.
 */
export function TemporaryPasswordForm({ userId, hours }: { userId: string; hours: number }) {
  const t = useT();
  const [state, action, pending] = useActionState(resetUserPassword, undefined);
  const [copied, setCopied] = useState(false);
  const issued = state?.ok ? state.temporaryPassword : undefined;
  const expires = state?.ok ? state.info : undefined;

  async function copy() {
    if (!issued) return;
    try {
      await navigator.clipboard.writeText(issued);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard access can be refused; the password is on the screen to copy by hand.
    }
  }

  return (
    <div className="space-y-3">
      <form
        onSubmit={(event) => {
          setCopied(false);
          submitWithoutReset(action)(event);
        }}
        className="flex flex-wrap items-center gap-3"
      >
        <input type="hidden" name="userId" value={userId} />
        <button type="submit" disabled={pending} className={issued ? btnSecondary : btnPrimary}>
          <KeyRound className="h-4 w-4" aria-hidden />
          {pending
            ? t("กำลังรีเซ็ต...", "ກຳລັງຣີເຊັດ...", "Resetting...")
            : issued
              ? t("รีเซ็ตอีกครั้ง", "ຣີເຊັດອີກຄັ້ງ", "Reset again")
              : t("รีเซ็ตรหัสผ่าน", "ຣີເຊັດລະຫັດຜ່ານ", "Reset password")}
        </button>
        <span className="text-xs text-slate-500">
          {t(
            `ระบบสร้างรหัสชั่วคราวให้ ใช้ได้ ${hours} ชั่วโมง และต้องตั้งรหัสใหม่เสมอ`,
            `ລະບົບສ້າງລະຫັດຊົ່ວຄາວໃຫ້ ໃຊ້ໄດ້ ${hours} ຊົ່ວໂມງ ແລະ ຕ້ອງຕັ້ງລະຫັດໃໝ່ສະເໝີ`,
            `The system makes a temporary password. It works for ${hours} ${hours === 1 ? "hour" : "hours"} and must always be replaced.`,
          )}
        </span>
      </form>

      {state?.error && (
        <p role="alert" className={errorTextClass}>
          {state.error}
        </p>
      )}

      {issued && (
        <div role="status" className="space-y-2 rounded-xl bg-emerald-50 p-4 ring-1 ring-emerald-200 ring-inset">
          <p className="text-sm font-medium text-emerald-900">{t("รีเซ็ตแล้ว รหัสผ่านชั่วคราวคือ", "ຣີເຊັດແລ້ວ ລະຫັດຜ່ານຊົ່ວຄາວແມ່ນ", "Reset. The temporary password is")}</p>
          <div className="flex flex-wrap items-center gap-2">
            <code className="rounded-lg bg-white px-3 py-2 font-mono text-base text-slate-900 ring-1 ring-emerald-200 ring-inset select-all">{issued}</code>
            <button type="button" onClick={copy} className={btnSecondary}>
              <Copy className="h-4 w-4" aria-hidden />
              {copied ? t("คัดลอกแล้ว", "ສຳເນົາແລ້ວ", "Copied") : t("คัดลอก", "ສຳເນົາ", "Copy")}
            </button>
          </div>
          <p className="text-xs text-emerald-900">
            {t(
              `ส่งรหัสนี้ให้ผู้ใช้เอง ระบบจะไม่แสดงอีกเมื่อออกจากหน้านี้${expires ? ` · หมดอายุ ${expires}` : ""} · ผู้ใช้ถูกออกจากระบบทุกอุปกรณ์แล้ว`,
              `ສົ່ງລະຫັດນີ້ໃຫ້ຜູ້ໃຊ້ເອງ ລະບົບຈະບໍ່ສະແດງອີກເມື່ອອອກຈາກໜ້ານີ້${expires ? ` · ໝົດອາຍຸ ${expires}` : ""} · ຜູ້ໃຊ້ຖືກອອກຈາກລະບົບທຸກອຸປະກອນແລ້ວ`,
              `Give it to the person yourself: it is not shown again once you leave this page${expires ? ` · expires ${expires}` : ""} · they have been signed out on every device.`,
            )}
          </p>
        </div>
      )}
    </div>
  );
}
