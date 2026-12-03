"use client";

import { useActionState } from "react";
import { saveSecurityPolicy, unlockAllAccounts } from "@/app/actions/security-policy";
import { useT } from "@/components/lang-provider";
import { SECURITY_POLICY_LIMITS, type SecurityPolicy } from "@/lib/security-policy";
import { submitWithoutReset } from "@/lib/submit-without-reset";
import { btnPrimary, btnSecondary, cardClass, errorTextClass, helpTextClass, inputClass, inputErrorClass, labelClass } from "@/lib/ui";

/**
 * The account security policy, for administrators: how many wrong passwords lock an account and for how long, and
 * how long a sign-in lasts. `lockedNow` is how many accounts are locked at this moment.
 */
export function SecurityPolicyForm({ policy, lockedNow }: { policy: SecurityPolicy; lockedNow: number }) {
  const t = useT();
  const [state, action, pending] = useActionState(saveSecurityPolicy, undefined);
  const [unlockState, unlockAction, unlocking] = useActionState(unlockAllAccounts, undefined);
  const errors = state?.fieldErrors ?? {};

  const fields: { name: keyof SecurityPolicy; label: string; help: string; unit: string }[] = [
    {
      name: "lockAttempts",
      label: t("ล็อกบัญชีเมื่อใส่รหัสผิดครบ", "ລັອກບັນຊີເມື່ອໃສ່ລະຫັດຜິດຄົບ", "Lock the account after"),
      unit: t("ครั้ง", "ຄັ້ງ", "wrong passwords"),
      help: t(
        "ตั้งแต่ครั้งที่ 3 ระบบจะบอกจำนวนครั้งที่เหลือ",
        "ຕັ້ງແຕ່ຄັ້ງທີ 3 ລະບົບຈະບອກຈຳນວນຄັ້ງທີ່ເຫຼືອ",
        "From the third wrong password on, the sign-in page says how many tries are left.",
      ),
    },
    {
      name: "lockMinutes",
      label: t("ระยะเวลาที่ล็อก", "ໄລຍະເວລາທີ່ລັອກ", "Keep it locked for"),
      unit: t("นาที", "ນາທີ", "minutes"),
      help: t(
        "ระหว่างนี้ปุ่มเข้าสู่ระบบกดไม่ได้และนับถอยหลังจนครบเวลา",
        "ລະຫວ່າງນີ້ປຸ່ມເຂົ້າສູ່ລະບົບກົດບໍ່ໄດ້ ແລະ ນັບຖອຍຫຼັງຈົນຄົບເວລາ",
        "Meanwhile the sign-in button is off and counts down to the end of the lock.",
      ),
    },
    {
      name: "sessionDays",
      label: t("อายุ Session", "ອາຍຸ Session", "Session lifetime"),
      unit: t("วัน", "ມື້", "days"),
      help: t(
        "ครบแล้วต้องเข้าสู่ระบบด้วยรหัสผ่านใหม่ มีผลกับการเข้าสู่ระบบครั้งถัดไป",
        "ຄົບແລ້ວຕ້ອງເຂົ້າສູ່ລະບົບດ້ວຍລະຫັດຜ່ານໃໝ່ ມີຜົນກັບການເຂົ້າສູ່ລະບົບຄັ້ງຕໍ່ໄປ",
        "After that the password is asked again. Applies to sign-ins from now on.",
      ),
    },
    {
      name: "idleMinutes",
      label: t("ออกจากระบบเมื่อไม่ใช้งาน", "ອອກຈາກລະບົບເມື່ອບໍ່ໃຊ້ງານ", "Sign out when idle for"),
      unit: t("นาที", "ນາທີ", "minutes"),
      help: t(
        "เตือนก่อน 1 นาที แล้วออกจากระบบ ใส่ 0 เพื่อปิด มีผลแม้ติ๊กจดจำการเข้าสู่ระบบ",
        "ເຕືອນກ່ອນ 1 ນາທີ ແລ້ວອອກຈາກລະບົບ ໃສ່ 0 ເພື່ອປິດ ມີຜົນເຖິງແມ່ນຕິກຈື່ການເຂົ້າສູ່ລະບົບ",
        "A one-minute warning, then signed out. 0 turns it off. Applies even with \"keep me signed in\".",
      ),
    },
    {
      name: "tempPasswordHours",
      label: t("อายุรหัสผ่านชั่วคราว", "ອາຍຸລະຫັດຜ່ານຊົ່ວຄາວ", "Temporary password lasts"),
      unit: t("ชั่วโมง", "ຊົ່ວໂມງ", "hours"),
      help: t(
        "รหัสที่ผู้ดูแลระบบรีเซ็ตให้ ใช้เข้าได้ภายในเวลานี้ และต้องตั้งรหัสใหม่เสมอ",
        "ລະຫັດທີ່ຜູ້ດູແລລະບົບຣີເຊັດໃຫ້ ໃຊ້ເຂົ້າໄດ້ພາຍໃນເວລານີ້ ແລະ ຕ້ອງຕັ້ງລະຫັດໃໝ່ສະເໝີ",
        "A password an administrator resets can be used for this long, and must always be replaced.",
      ),
    },
  ];

  return (
    <div className="space-y-5">
      <form onSubmit={submitWithoutReset(action)} className={`${cardClass} space-y-5 p-5 sm:p-6`} noValidate>
        <div>
          <h3 className="font-semibold text-slate-900">{t("นโยบายความปลอดภัยบัญชี", "ນະໂຍບາຍຄວາມປອດໄພບັນຊີ", "Account security policy")}</h3>
          <p className="mt-1 text-sm text-slate-500">
            {t(
              "ค่าที่ตั้งไว้ที่นี่มีผลทันทีกับทุกบัญชี ไม่ต้องติดตั้งระบบใหม่",
              "ຄ່າທີ່ຕັ້ງໄວ້ບ່ອນນີ້ມີຜົນທັນທີກັບທຸກບັນຊີ ບໍ່ຕ້ອງຕິດຕັ້ງລະບົບໃໝ່",
              "What is set here applies to every account at once, without a new deploy.",
            )}
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          {fields.map((field) => {
            const [min, max] = SECURITY_POLICY_LIMITS[field.name];
            const error = errors[field.name];
            return (
              <div key={field.name}>
                <label htmlFor={field.name} className={labelClass}>
                  {field.label}
                </label>
                <div className="flex items-center gap-2">
                  <input
                    id={field.name}
                    name={field.name}
                    type="number"
                    inputMode="numeric"
                    min={min}
                    max={max}
                    step={1}
                    defaultValue={policy[field.name]}
                    required
                    className={`${inputClass} w-24 ${error ? inputErrorClass : ""}`}
                  />
                  <span className="text-sm text-slate-600">{field.unit}</span>
                </div>
                {error ? <p className={errorTextClass}>{error}</p> : <p className={helpTextClass}>{field.help}</p>}
              </div>
            );
          })}
        </div>

        {state?.error && (
          <p role="alert" className={errorTextClass}>
            {state.error}
          </p>
        )}
        <div className="flex flex-wrap items-center gap-3">
          <button type="submit" disabled={pending} className={btnPrimary}>
            {pending ? t("กำลังบันทึก...", "ກຳລັງບັນທຶກ...", "Saving...") : t("บันทึกนโยบาย", "ບັນທຶກນະໂຍບາຍ", "Save policy")}
          </button>
          {state?.ok && (
            <span role="status" className="rounded-lg bg-emerald-50 px-2.5 py-1 text-sm text-emerald-700">
              {t("บันทึกนโยบายแล้ว", "ບັນທຶກນະໂຍບາຍແລ້ວ", "Policy saved")}
            </span>
          )}
        </div>
      </form>

      <form onSubmit={submitWithoutReset(unlockAction)} className={`${cardClass} space-y-3 p-5 sm:p-6`}>
        <h3 className="font-semibold text-slate-900">{t("บัญชีที่ถูกล็อก", "ບັນຊີທີ່ຖືກລັອກ", "Locked accounts")}</h3>
        <p className="text-sm text-slate-500">
          {t(
            `ตอนนี้มี ${lockedNow} บัญชีถูกล็อกจากการใส่รหัสผิด การปลดล็อกทั้งหมดจะเริ่มนับจำนวนครั้งที่ผิดใหม่ทุกบัญชี`,
            `ຕອນນີ້ມີ ${lockedNow} ບັນຊີຖືກລັອກຈາກການໃສ່ລະຫັດຜິດ ການປົດລັອກທັງໝົດຈະເລີ່ມນັບຈຳນວນຄັ້ງທີ່ຜິດໃໝ່ທຸກບັນຊີ`,
            `${lockedNow} ${lockedNow === 1 ? "account is" : "accounts are"} locked after wrong passwords right now. Unlocking all also starts every count of wrong passwords again.`,
          )}
        </p>
        {unlockState?.error && (
          <p role="alert" className={errorTextClass}>
            {unlockState.error}
          </p>
        )}
        <div className="flex flex-wrap items-center gap-3">
          <button type="submit" disabled={unlocking} className={btnSecondary}>
            {unlocking ? t("กำลังปลดล็อก...", "ກຳລັງປົດລັອກ...", "Unlocking...") : t("ปลดล็อกทั้งหมด", "ປົດລັອກທັງໝົດ", "Unlock all")}
          </button>
          {unlockState?.ok && (
            <span role="status" className="rounded-lg bg-emerald-50 px-2.5 py-1 text-sm text-emerald-700">
              {unlockState.info}
            </span>
          )}
        </div>
      </form>
    </div>
  );
}
