"use client";

import { startTransition, useActionState, useState } from "react";
import { TriangleAlert } from "lucide-react";
import { changePassword } from "@/app/actions/users";
import { useT } from "@/components/lang-provider";
import { NewPasswordField } from "@/components/new-password-field";
import type { ActionState } from "@/lib/action-state";
import { PASSWORD_MAX_LENGTH, meetsPasswordRules } from "@/lib/password-rules";
import { btnPrimary, btnSecondary, errorTextClass, inputClass, inputErrorClass, labelClass } from "@/lib/ui";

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
  // The form's values, held while the person answers "sign out your other devices?".
  const [asking, setAsking] = useState<FormData | null>(null);

  function send(otherDevices: "logout" | "keep") {
    if (!asking) return;
    asking.set("otherDevices", otherDevices);
    const formData = asking;
    setAsking(null);
    startTransition(() => action(formData));
  }

  const mismatch = confirm !== "" && confirm !== password;
  const ready = meetsPasswordRules(password, hasPassword ? current : undefined) && confirm === password && (!hasPassword || current !== "");
  const confirmError = mismatch
    ? t("รหัสผ่านใหม่ทั้งสองช่องไม่ตรงกัน", "ລະຫັດຜ່ານໃໝ່ທັງສອງຊ່ອງບໍ່ກົງກັນ", "The two new passwords do not match")
    : errors.confirmPassword;

  return (
    <form
      onSubmit={(event) => {
        // Not sent yet: first the question about the other devices (the standard's step after the form).
        event.preventDefault();
        setAsking(new FormData(event.currentTarget));
      }}
      className="space-y-4"
      noValidate
    >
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
            {state.info}
          </span>
        )}
      </div>

      {asking && (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-slate-950/50 backdrop-blur-sm sm:items-center sm:p-4" role="dialog" aria-modal="true" aria-labelledby="other-devices-title">
          <div className="w-full rounded-t-2xl bg-white p-6 shadow-2xl sm:max-w-md sm:rounded-2xl">
            <h3 id="other-devices-title" className="text-base font-semibold text-slate-900">
              {t("ออกจากระบบอุปกรณ์อื่นด้วยไหม?", "ອອກລະບົບອຸປະກອນອື່ນ?", "Sign out your other devices?")}
            </h3>
            <p className="mt-2 text-sm text-slate-600">
              {t(
                "อุปกรณ์นี้ยังอยู่ในระบบ ถ้าสงสัยว่ามีคนอื่นรู้รหัสเดิม ให้ออกจากระบบทุกอุปกรณ์อื่น",
                "ອຸປະກອນນີ້ຍັງຢູ່ໃນລະບົບ ຖ້າສົງໄສວ່າມີຄົນອື່ນຮູ້ລະຫັດເກົ່າ ໃຫ້ອອກທຸກອຸປະກອນອື່ນ",
                "This device stays signed in. If someone else may know the old password, sign out every other device.",
              )}
            </p>
            <div className="mt-5 flex flex-col gap-2">
              <button type="button" onClick={() => send("logout")} className={`${btnPrimary} w-full`} autoFocus>
                {t("ออกจากระบบทุกอุปกรณ์อื่น (แนะนำ)", "ອອກທຸກອຸປະກອນອື່ນ (ແນະນຳ)", "Sign out every other device (recommended)")}
              </button>
              <button type="button" onClick={() => send("keep")} className={`${btnSecondary} w-full`}>
                {t("ให้อยู่ต่อ", "ໃຫ້ຢູ່ຕໍ່", "Leave them signed in")}
              </button>
              <button type="button" onClick={() => setAsking(null)} className="mt-1 text-sm text-slate-500 hover:text-slate-700">
                {t("ยกเลิก", "ຍົກເລີກ", "Cancel")}
              </button>
            </div>
          </div>
        </div>
      )}
    </form>
  );
}
