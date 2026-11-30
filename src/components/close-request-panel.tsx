"use client";

import { useActionState } from "react";
import { changeStatus } from "@/app/actions/requests";
import { useT } from "@/components/lang-provider";
import { submitWithoutReset } from "@/lib/submit-without-reset";
import { btnPrimary, cardClass, errorTextClass, inputClass, labelClass } from "@/lib/ui";

/**
 * Closing a request for someone who may close requests but is not of the IT team (who close from their own panel):
 * one button that marks the request completed, with an optional message to the requester.
 */
export function CloseRequestPanel({ requestId }: { requestId: string }) {
  const t = useT();
  const [state, action, pending] = useActionState(changeStatus, undefined);

  return (
    <section className={`${cardClass} space-y-3 p-4`}>
      <div>
        <h2 className="font-semibold text-slate-900">{t("ปิดงาน", "ປິດວຽກ", "Close the request")}</h2>
        <p className="mt-1 text-xs text-slate-500">
          {t(
            "ทีม IT ดำเนินการแล้ว กดปิดงานเมื่อตรวจสอบว่างานเสร็จเรียบร้อย การปิดงานย้อนกลับไม่ได้",
            "ທີມ IT ດຳເນີນການແລ້ວ ກົດປິດວຽກເມື່ອກວດສອບວ່າວຽກສຳເລັດຮຽບຮ້ອຍ ການປິດວຽກຍ້ອນກັບບໍ່ໄດ້",
            "The IT team has done the work. Close the request once you have checked it is finished. This cannot be undone.",
          )}
        </p>
      </div>
      <form onSubmit={submitWithoutReset(action)} className="space-y-3">
        <input type="hidden" name="requestId" value={requestId} />
        <input type="hidden" name="to" value="COMPLETED" />
        <div>
          <label htmlFor="close-note" className={labelClass}>
            {t("ข้อความถึงผู้ขอ", "ຂໍ້ຄວາມເຖິງຜູ້ຂໍ", "Message to requester")}
          </label>
          <textarea id="close-note" name="note" rows={3} maxLength={2000} placeholder={t("ไม่บังคับ", "ບໍ່ບັງຄັບ", "Optional")} className={inputClass} />
        </div>
        {state?.error && (
          <p role="alert" className={errorTextClass}>
            {state.error}
          </p>
        )}
        <button type="submit" disabled={pending} className={`${btnPrimary} w-full`}>
          {pending ? t("กำลังบันทึก...", "ກຳລັງບັນທຶກ...", "Saving...") : t("ปิดงาน (เสร็จสิ้น)", "ປິດວຽກ (ສຳເລັດ)", "Close as completed")}
        </button>
      </form>
    </section>
  );
}
