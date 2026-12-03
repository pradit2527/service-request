"use client";

import { useActionState, useState } from "react";
import { assignRequest } from "@/app/actions/requests";
import { useT } from "@/components/lang-provider";
import { submitWithoutReset } from "@/lib/submit-without-reset";
import { btnSecondary, errorTextClass, inputClass, labelClass } from "@/lib/ui";

export type AssignablePerson = { id: string; name: string };

/**
 * Hands a request to someone of the IT team. Only shown to department heads; the server checks it again.
 * "Assign to me" lets the department head take the request themselves.
 */
export function AssignForm({
  requestId,
  assigneeId,
  staff,
  currentUserId,
}: {
  requestId: string;
  assigneeId: string | null;
  staff: AssignablePerson[];
  currentUserId: string;
}) {
  const t = useT();
  const [state, action, pending] = useActionState(assignRequest, undefined);
  const [value, setValue] = useState(assigneeId ?? "");
  const canTakeIt = staff.some((person) => person.id === currentUserId);

  return (
    <form onSubmit={submitWithoutReset(action)} className="space-y-3">
      <input type="hidden" name="requestId" value={requestId} />
      <div>
        <label htmlFor="assigneeId" className={labelClass}>
          {t("ผู้รับผิดชอบ", "ຜູ້ຮັບຜິດຊອບ", "Assignee")}
        </label>
        <select id="assigneeId" name="assigneeId" value={value} onChange={(e) => setValue(e.target.value)} className={inputClass}>
          <option value="">{t("ยังไม่มอบหมาย", "ຍັງບໍ່ໄດ້ມອບໝາຍ", "Unassigned")}</option>
          {staff.map((s) => (
            <option key={s.id} value={s.id}>
              {s.name}
              {s.id === currentUserId ? t(" (ฉัน)", " (ຂ້ອຍ)", " (me)") : ""}
            </option>
          ))}
        </select>
      </div>
      {state?.error && (
        <p role="alert" className={errorTextClass}>
          {state.error}
        </p>
      )}
      <div className="flex flex-wrap gap-2">
        <button type="submit" disabled={pending} className={`${btnSecondary} flex-1 whitespace-nowrap`}>
          {pending ? t("กำลังบันทึก...", "ກຳລັງບັນທຶກ...", "Saving...") : t("บันทึกผู้รับผิดชอบ", "ບັນທຶກຜູ້ຮັບຜິດຊອບ", "Save assignee")}
        </button>
        {canTakeIt && value !== currentUserId && (
          <button type="button" onClick={() => setValue(currentUserId)} className={`${btnSecondary} whitespace-nowrap`}>
            {t("รับเรื่องเอง", "ຮັບເລື່ອງເອງ", "Assign to me")}
          </button>
        )}
      </div>
    </form>
  );
}
