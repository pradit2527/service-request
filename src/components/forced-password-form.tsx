"use client";

import { useActionState, useState } from "react";
import { TriangleAlert } from "lucide-react";
import { logout } from "@/app/actions/auth";
import { setInitialPassword } from "@/app/actions/users";
import { useT } from "@/components/lang-provider";
import { NewPasswordField } from "@/components/new-password-field";
import { PASSWORD_MAX_LENGTH, meetsPasswordRules } from "@/lib/password-rules";
import { submitWithoutReset } from "@/lib/submit-without-reset";
import { btnPrimary, btnSecondary, errorTextClass, inputClass, inputErrorClass, labelClass } from "@/lib/ui";

/**
 * The forced "set a new password" form after signing in with a temporary password (ATECH Auth W-11 step 4, R23):
 * new password and confirmation, nothing to skip or go back to. Signing out is the only other thing to do, as a
 * full-width secondary button under the primary one. Whether the new password equals the temporary one is checked by
 * the server, which has it.
 */
export function ForcedPasswordForm() {
  const t = useT();
  const [state, action, pending] = useActionState(setInitialPassword, undefined);
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const errors = state?.fieldErrors ?? {};

  const mismatch = confirm !== "" && confirm !== password;
  const ready = meetsPasswordRules(password) && confirm === password;
  const confirmError = mismatch
    ? t("รหัสผ่านใหม่ทั้งสองช่องไม่ตรงกัน", "ລະຫັດຜ່ານໃໝ່ທັງສອງຊ່ອງບໍ່ກົງກັນ", "The two new passwords do not match")
    : errors.confirmPassword;

  return (
    <div className="space-y-3">
      <form onSubmit={submitWithoutReset(action)} className="space-y-4" noValidate>
        {state?.error && (
          <p role="alert" className="flex gap-2.5 rounded-xl bg-red-50 px-3.5 py-3 text-sm text-red-700 ring-1 ring-red-200 ring-inset">
            <TriangleAlert className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
            {state.error}
          </p>
        )}
        <NewPasswordField
          id="newPassword"
          name="newPassword"
          label={t("รหัสผ่านใหม่", "ລະຫັດຜ່ານໃໝ່", "New password")}
          value={password}
          onChange={setPassword}
          onGenerate={setConfirm}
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
        <button type="submit" disabled={pending || !ready} className={`${btnPrimary} w-full`}>
          {pending ? t("กำลังบันทึก...", "ກຳລັງບັນທຶກ...", "Saving...") : t("บันทึกรหัสผ่านใหม่", "ບັນທຶກລະຫັດຜ່ານໃໝ່", "Save new password")}
        </button>
      </form>
      <form action={logout}>
        <button type="submit" className={`${btnSecondary} w-full`}>
          {t("ออกจากระบบ", "ອອກຈາກລະບົບ", "Sign out")}
        </button>
      </form>
    </div>
  );
}
