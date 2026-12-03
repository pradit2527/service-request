"use client";

import { useActionState, useState } from "react";
import { TriangleAlert } from "lucide-react";
import { changePassword } from "@/app/actions/users";
import { useT } from "@/components/lang-provider";
import { NewPasswordField } from "@/components/new-password-field";
import type { ActionState } from "@/lib/action-state";
import { PASSWORD_MAX_LENGTH, meetsPasswordRules } from "@/lib/password-rules";
import { submitWithoutReset } from "@/lib/submit-without-reset";
import { btnPrimary, errorTextClass, inputClass, inputErrorClass, labelClass } from "@/lib/ui";

/**
 * The signed-in user's own password. `hasPassword` is false for someone who has only signed in with Google so far:
 * they are not asked for a current password, because they have none.
 * The save button stays off until the new password meets every rule and the confirmation matches.
 */
export function ChangePasswordForm({ hasPassword }: { hasPassword: boolean }) {
  const t = useT();
  const [current, setCurrent] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  // The fields keep what was typed when the server refuses, and are emptied once the password is saved.
  const [state, action, pending] = useActionState(async (previous: ActionState, formData: FormData) => {
    const result = await changePassword(previous, formData);
    if (result?.ok) {
      setCurrent("");
      setPassword("");
      setConfirm("");
    }
    return result;
  }, undefined);
  const errors = state?.fieldErrors ?? {};

  const mismatch = confirm !== "" && confirm !== password;
  const ready = meetsPasswordRules(password, hasPassword ? current : undefined) && confirm === password && (!hasPassword || current !== "");
  const confirmError = mismatch
    ? t("รหัสผ่านใหม่ทั้งสองช่องไม่ตรงกัน", "ລະຫັດຜ່ານໃໝ່ທັງສອງຊ່ອງບໍ່ກົງກັນ", "The two new passwords do not match")
    : errors.confirmPassword;

  return (
    <form onSubmit={submitWithoutReset(action)} className="space-y-4" noValidate>
      {state?.error && (
        <p role="alert" className="flex gap-2.5 rounded-xl bg-red-50 px-3.5 py-3 text-sm text-red-700 ring-1 ring-red-200 ring-inset">
          <TriangleAlert className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
          {state.error}
        </p>
      )}

      {hasPassword && (
        <div>
          <label htmlFor="currentPassword" className={labelClass}>
            {t("รหัสผ่านปัจจุบัน", "ລະຫັດຜ່ານປັດຈຸບັນ", "Current password")}
          </label>
          <input
            id="currentPassword"
            name="currentPassword"
            type="password"
            autoComplete="current-password"
            value={current}
            onChange={(event) => setCurrent(event.target.value)}
            className={`${inputClass} ${errors.currentPassword ? inputErrorClass : ""}`}
          />
          {errors.currentPassword && <p className={errorTextClass}>{errors.currentPassword}</p>}
        </div>
      )}

      <div className="grid gap-4 sm:grid-cols-2">
        <NewPasswordField
          id="newPassword"
          name="newPassword"
          label={t("รหัสผ่านใหม่", "ລະຫັດຜ່ານໃໝ່", "New password")}
          value={password}
          onChange={setPassword}
          onGenerate={setConfirm}
          previous={hasPassword ? current : undefined}
          serverError={errors.newPassword}
        />
        <div>
          <label htmlFor="confirmPassword" className={labelClass}>
            {t("ยืนยันรหัสผ่านใหม่", "ຢືນຢັນລະຫັດຜ່ານໃໝ່", "Confirm new password")}
          </label>
          <input
            id="confirmPassword"
            name="confirmPassword"
            type="password"
            autoComplete="new-password"
            maxLength={PASSWORD_MAX_LENGTH}
            value={confirm}
            onChange={(event) => setConfirm(event.target.value)}
            aria-invalid={Boolean(confirmError)}
            className={`${inputClass} ${confirmError ? inputErrorClass : ""}`}
          />
          {confirmError && <p className={errorTextClass}>{confirmError}</p>}
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <button type="submit" disabled={pending || !ready} className={btnPrimary}>
          {pending
            ? t("กำลังบันทึก...", "ກຳລັງບັນທຶກ...", "Saving...")
            : hasPassword
              ? t("บันทึกรหัสผ่านใหม่", "ບັນທຶກລະຫັດຜ່ານໃໝ່", "Save new password")
              : t("ตั้งรหัสผ่าน", "ຕັ້ງລະຫັດຜ່ານ", "Set password")}
        </button>
        {state?.ok && (
          <span role="status" className="rounded-lg bg-emerald-50 px-2.5 py-1 text-sm text-emerald-700">
            {t(
              "เปลี่ยนรหัสผ่านสำเร็จ อุปกรณ์อื่นถูกออกจากระบบแล้ว",
              "ປ່ຽນລະຫັດຜ່ານສຳເລັດ ອຸປະກອນອື່ນຖືກອອກຈາກລະບົບແລ້ວ",
              "Password changed. You have been signed out on your other devices.",
            )}
          </span>
        )}
      </div>
    </form>
  );
}
