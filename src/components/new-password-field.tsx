"use client";

import { useState } from "react";
import { Check, Copy, RefreshCw, Sparkles, X } from "lucide-react";
import { useT } from "@/components/lang-provider";
import {
  PASSWORD_MAX_LENGTH,
  PASSWORD_RULES,
  PASSWORD_RULE_ERROR,
  PASSWORD_RULE_LABEL,
  PASSWORD_STRENGTH_LABEL,
  checkPasswordRules,
  passwordStrength,
} from "@/lib/password-rules";
import { generateTemporaryPassword } from "@/lib/temp-password";
import { errorTextClass, inputClass, inputErrorClass, labelClass } from "@/lib/ui";

const STRENGTH_STYLE = {
  empty: { width: "w-0", bar: "bg-slate-200", text: "text-slate-500" },
  weak: { width: "w-1/3", bar: "bg-red-500", text: "text-red-600" },
  medium: { width: "w-2/3", bar: "bg-amber-500", text: "text-amber-700" },
  strong: { width: "w-full", bar: "bg-emerald-500", text: "text-emerald-700" },
} as const;

/**
 * The new-password field of every form (ATECH Auth Standard R21): the field, a strength bar, the checklist of rules
 * and the generator. The form owns the value and the confirm value, so "generate" can fill both and the form can
 * keep its save button off until every rule passes.
 *
 * - "✦ generate" (top right of the label) makes a 12-character password on this device, shows it in clear text and
 *   copies it into the confirm field. The link then gives way to "copy" and "generate again" under the field.
 * - Typing over a generated password takes those buttons away and hides the text again.
 * - A rule that fails after typing turns its row red, puts a red border on the field and one line under it.
 */
export function NewPasswordField({
  id,
  name,
  label,
  value,
  onChange,
  onGenerate,
  previous,
  serverError,
}: {
  id: string;
  name: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  /** Called with a generated password, after `onChange`: the form copies it into its confirm field. */
  onGenerate: (value: string) => void;
  /** The password being replaced, when the form has it, for the "not the old one" row. */
  previous?: string;
  serverError?: string;
}) {
  const t = useT();
  const [generated, setGenerated] = useState(false);
  const [copied, setCopied] = useState(false);

  const checks = checkPasswordRules(value, previous);
  const typed = value !== "";
  const firstFailed = typed ? PASSWORD_RULES.find((rule) => !checks[rule]) : undefined;
  const strength = passwordStrength(value);
  const style = STRENGTH_STYLE[strength];
  const helper = serverError ?? (firstFailed ? t(PASSWORD_RULE_ERROR[firstFailed]) : undefined);

  function generate() {
    const password = generateTemporaryPassword();
    onChange(password);
    onGenerate(password);
    setGenerated(true);
    setCopied(false);
  }

  async function copy() {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard access can be refused; the password is in the box to copy by hand.
    }
  }

  return (
    <div>
      <div className="flex items-end justify-between gap-3">
        <label htmlFor={id} className={labelClass}>
          {label}
        </label>
        {!generated && (
          <button type="button" onClick={generate} className="mb-1.5 inline-flex items-center gap-1 text-xs font-medium text-indigo-600 hover:text-indigo-700">
            <Sparkles className="h-3.5 w-3.5" aria-hidden />
            {t("สร้างรหัสให้", "ສ້າງລະຫັດໃຫ້", "Generate one for me")}
          </button>
        )}
      </div>
      <input
        id={id}
        name={name}
        type={generated ? "text" : "password"}
        autoComplete="new-password"
        spellCheck={false}
        maxLength={PASSWORD_MAX_LENGTH}
        value={value}
        onChange={(event) => {
          onChange(event.target.value);
          setGenerated(false);
          setCopied(false);
        }}
        aria-invalid={Boolean(helper)}
        aria-describedby={`${id}-rules`}
        className={`${inputClass} ${generated ? "font-mono" : ""} ${helper ? inputErrorClass : ""}`}
      />
      {helper && (
        <p role="alert" className={errorTextClass}>
          {helper}
        </p>
      )}

      {generated && (
        <div className="mt-2 flex flex-wrap items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1 text-xs font-medium text-emerald-700">
            <Sparkles className="h-3.5 w-3.5" aria-hidden />
            {t("สร้างให้แล้ว", "ສ້າງໃຫ້ແລ້ວ", "Generated")}
          </span>
          <span className="flex gap-2">
            <button type="button" onClick={copy} className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-2.5 py-1 text-xs font-medium text-slate-700 hover:bg-slate-50">
              <Copy className="h-3.5 w-3.5" aria-hidden />
              {copied ? t("คัดลอกแล้ว", "ສຳເນົາແລ້ວ", "Copied") : t("คัดลอก", "ສຳເນົາ", "Copy")}
            </button>
            <button type="button" onClick={generate} className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-2.5 py-1 text-xs font-medium text-slate-700 hover:bg-slate-50">
              <RefreshCw className="h-3.5 w-3.5" aria-hidden />
              {t("สร้างใหม่", "ສ້າງໃໝ່", "Generate again")}
            </button>
          </span>
        </div>
      )}
      <p role="status" aria-live="polite" className={`mt-1 text-xs text-emerald-700 ${copied ? "" : "sr-only"}`}>
        {copied ? t("คัดลอกรหัสผ่านแล้ว", "ສຳເນົາລະຫັດຜ່ານແລ້ວ", "Password copied") : ""}
      </p>

      <div className="mt-2 flex items-center gap-2" aria-hidden={!typed}>
        <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-slate-100">
          <div className={`h-full rounded-full transition-all ${style.width} ${style.bar}`} />
        </div>
        <span className={`w-16 text-right text-xs font-medium ${style.text}`}>{strength === "empty" ? "" : t(PASSWORD_STRENGTH_LABEL[strength])}</span>
      </div>

      <ul id={`${id}-rules`} className="mt-2 space-y-1">
        {PASSWORD_RULES.map((rule) => {
          const passed = typed && checks[rule];
          const failed = typed && !checks[rule];
          return (
            <li key={rule} className={`flex items-center gap-1.5 text-xs ${passed ? "text-emerald-700" : failed ? "text-red-600" : "text-slate-500"}`}>
              {passed ? <Check className="h-3.5 w-3.5 shrink-0" aria-hidden /> : failed ? <X className="h-3.5 w-3.5 shrink-0" aria-hidden /> : <span className="inline-block h-1.5 w-1.5 shrink-0 rounded-full bg-slate-300 mx-1" aria-hidden />}
              <span>
                {t(PASSWORD_RULE_LABEL[rule])}
                {failed && <span> {t("— ยังไม่ผ่าน", "— ຍັງບໍ່ຜ່ານ", "— not yet")}</span>}
              </span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
