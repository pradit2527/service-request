"use client";

import { useActionState } from "react";
import { setCounter } from "@/app/actions/admin-data";
import { useT } from "@/components/lang-provider";
import { btnPrimary, btnTiny, errorTextClass, inputClass, inputErrorClass } from "@/lib/ui";

/** One running number (for example SR-2026) with a box to move it up. The server refuses a lower value. */
export function CounterForm({ counterKey, value }: { counterKey: string; value: number }) {
  const t = useT();
  const [state, action, pending] = useActionState(setCounter, undefined);
  const error = state?.fieldErrors?.value ?? state?.error;

  return (
    <form action={action} className="flex flex-wrap items-start gap-2">
      <input type="hidden" name="key" value={counterKey} />
      <div>
        <label htmlFor={`counter-${counterKey}`} className="sr-only">
          {t(`ค่าของตัวนับ ${counterKey}`, `ຄ່າຂອງຕົວນັບ ${counterKey}`, `Value of counter ${counterKey}`)}
        </label>
        <input
          id={`counter-${counterKey}`}
          name="value"
          type="number"
          inputMode="numeric"
          min={value}
          defaultValue={value}
          className={`${inputClass} w-32 py-1.5! ${error ? inputErrorClass : ""}`}
        />
        {error && <p className={`${errorTextClass} max-w-xs`}>{error}</p>}
      </div>
      <button type="submit" disabled={pending} className={`${btnPrimary} ${btnTiny} mt-0.5`}>
        {pending ? t("กำลังบันทึก...", "ກຳລັງບັນທຶກ...", "Saving...") : t("บันทึก", "ບັນທຶກ", "Save")}
      </button>
      {state?.ok && <span className="mt-1.5 text-xs font-medium text-emerald-700">{t("บันทึกแล้ว", "ບັນທຶກແລ້ວ", "Saved")}</span>}
    </form>
  );
}
