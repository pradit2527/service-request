"use client";

import { useActionState, useState } from "react";
import { changeSlaTier, changeStatus, reassignApprover } from "@/app/actions/requests";
import { AssignForm } from "@/components/assign-form";
import { useT } from "@/components/lang-provider";
import { l, type Localized } from "@/lib/i18n";
import { SLA_TIERS, SLA_TIER_DEF, type SlaTier } from "@/lib/sla";
import { NOTE_REQUIRED_STATUSES, STATUS_LABEL, type RequestStatus } from "@/lib/status";
import { submitWithoutReset } from "@/lib/submit-without-reset";
import { btnPrimary, btnSecondary, cardClass, errorTextClass, inputClass, inputErrorClass, labelClass } from "@/lib/ui";

type Person = { id: string; name: string };

const NOTE_HINT: Partial<Record<RequestStatus, Localized>> = {
  REJECTED: l("ระบุเหตุผลที่ไม่อนุมัติ", "ລະບຸເຫດຜົນທີ່ບໍ່ອະນຸມັດ", "Enter the reason for rejection"),
  NEED_INFO: l("ระบุข้อมูลที่ต้องการจากผู้ขอ", "ລະບຸຂໍ້ມູນທີ່ຕ້ອງການຈາກຜູ້ຂໍ", "Enter the information needed from the requester"),
  ON_HOLD: l(
    "ระบุสิ่งที่รอ เช่น รอผู้บริหารอนุมัติงบ / รออะไหล่จาก Vendor",
    "ລະບຸສິ່ງທີ່ລໍຖ້າ ເຊັ່ນ ລໍຖ້າຜູ້ບໍລິຫານອະນຸມັດງົບ / ລໍຖ້າອາໄຫຼ່ຈາກ Vendor",
    "State what you are waiting for, e.g. executive budget approval / spare parts from the Vendor",
  ),
};

export function StaffPanel({
  requestId,
  status,
  allowedStatuses,
  assigneeId,
  staff,
  currentUserId,
  slaTier,
  approverId,
  approvers,
  closerNames,
  canAssign,
  assigneeName,
  assignerNames,
}: {
  requestId: string;
  status: RequestStatus;
  allowedStatuses: RequestStatus[];
  assigneeId: string | null;
  staff: Person[];
  currentUserId: string;
  slaTier: SlaTier;
  approverId: string | null;
  approvers: Person[];
  /** The request is ready to be closed but this person may not close it: the people who can. Null otherwise. */
  closerNames: string[] | null;
  /** Whether this person is a department head, who assigns the request; everybody else only sees who has it. */
  canAssign: boolean;
  assigneeName: string | null;
  /** This person cannot work on the request because it was not assigned to them: the department heads. Null otherwise. */
  assignerNames: string[] | null;
}) {
  const t = useT();

  return (
    <section className={`${cardClass} space-y-5 p-4`}>
      <h2 className="font-semibold text-slate-900">{t("สำหรับทีม IT", "ສຳລັບທີມ IT", "For the IT team")}</h2>

      {status === "PENDING_APPROVAL" ? (
        <>
          <p className="rounded-xl bg-indigo-50 px-3 py-2.5 text-xs text-indigo-700">
            {t(
              "รอหัวหน้างานอนุมัติ ทีม IT จะดำเนินการได้หลังจากอนุมัติ",
              "ລໍຖ້າຫົວໜ້າອະນຸມັດ ທີມ IT ຈະດຳເນີນການໄດ້ຫຼັງຈາກອະນຸມັດ",
              "Waiting for manager approval. The IT team can proceed once it is approved.",
            )}
          </p>
          <ApproverForm key={approverId ?? "none"} requestId={requestId} approverId={approverId} approvers={approvers} />
        </>
      ) : (
        <>
          {/* Remount when the available transitions change so the select resets to a valid option. */}
          <StatusForm key={allowedStatuses.join(",")} requestId={requestId} allowed={allowedStatuses} waitingFor={assignerNames} />
          {closerNames && (
            <p className="rounded-xl bg-amber-50 px-3 py-2.5 text-xs text-amber-800">
              {closerNames.length > 0
                ? t(
                    `ผู้ที่ปิดงาน (เสร็จสิ้น) ได้: ${closerNames.join(", ")}`,
                    `ຜູ້ທີ່ປິດວຽກ (ສຳເລັດ) ໄດ້: ${closerNames.join(", ")}`,
                    `Only these people can close the request as completed: ${closerNames.join(", ")}`,
                  )
                : t(
                    "ยังไม่มีใครได้รับสิทธิ์ปิดงาน ให้ผู้ดูแลระบบกำหนดในเมนูจัดการผู้ใช้",
                    "ຍັງບໍ່ມີໃຜໄດ້ຮັບສິດປິດວຽກ ໃຫ້ຜູ້ດູແລລະບົບກຳນົດໃນເມນູຈັດການຜູ້ໃຊ້",
                    "Nobody may close requests yet. An administrator sets this under user management.",
                  )}
            </p>
          )}
          <hr className="border-slate-100" />
          {canAssign ? (
            <AssignForm key={assigneeId ?? "none"} requestId={requestId} assigneeId={assigneeId} staff={staff} currentUserId={currentUserId} />
          ) : (
            <div>
              <p className={labelClass}>{t("ผู้รับผิดชอบ", "ຜູ້ຮັບຜິດຊອບ", "Assignee")}</p>
              <p className="text-sm text-slate-900">
                {assigneeName ?? t("ยังไม่มอบหมาย", "ຍັງບໍ່ໄດ້ມອບໝາຍ", "Unassigned")}
                {assigneeId === currentUserId ? t(" (ฉัน)", " (ຂ້ອຍ)", " (me)") : ""}
              </p>
            </div>
          )}
        </>
      )}

      <hr className="border-slate-100" />
      <SlaTierForm key={slaTier} requestId={requestId} slaTier={slaTier} />
    </section>
  );
}

function StatusForm({ requestId, allowed, waitingFor }: { requestId: string; allowed: RequestStatus[]; waitingFor: string[] | null }) {
  const t = useT();
  const [state, action, pending] = useActionState(changeStatus, undefined);
  const [to, setTo] = useState<RequestStatus | "">(allowed[0] ?? "");

  if (allowed.length === 0 && waitingFor) {
    return (
      <p className="rounded-xl bg-amber-50 px-3 py-2.5 text-xs text-amber-800">
        {waitingFor.length > 0
          ? t(
              `คำขอนี้ยังไม่ได้มอบหมายให้คุณ คุณดำเนินการได้เมื่อหัวหน้าแผนกมอบหมายให้คุณ หัวหน้าแผนก: ${waitingFor.join(", ")}`,
              `ຄຳຂໍນີ້ຍັງບໍ່ໄດ້ມອບໝາຍໃຫ້ທ່ານ ທ່ານດຳເນີນການໄດ້ເມື່ອຫົວໜ້າພະແນກມອບໝາຍໃຫ້ທ່ານ ຫົວໜ້າພະແນກ: ${waitingFor.join(", ")}`,
              `This request is not assigned to you. You can work on it once a department head assigns it to you. Department heads: ${waitingFor.join(", ")}`,
            )
          : t(
              "คำขอนี้ยังไม่ได้มอบหมายให้คุณ และยังไม่มีใครเป็นหัวหน้าแผนก ให้ผู้ดูแลระบบกำหนดในเมนูจัดการผู้ใช้",
              "ຄຳຂໍນີ້ຍັງບໍ່ໄດ້ມອບໝາຍໃຫ້ທ່ານ ແລະ ຍັງບໍ່ມີໃຜເປັນຫົວໜ້າພະແນກ ໃຫ້ຜູ້ດູແລລະບົບກຳນົດໃນເມນູຈັດການຜູ້ໃຊ້",
              "This request is not assigned to you, and nobody is a department head yet. An administrator sets this under user management.",
            )}
      </p>
    );
  }

  if (allowed.length === 0) {
    return (
      <p className="text-sm text-slate-500">
        {t(
          "คำขอนี้อยู่ในสถานะสุดท้าย ไม่สามารถเปลี่ยนสถานะได้",
          "ຄຳຂໍນີ້ຢູ່ໃນສະຖານະສຸດທ້າຍ ບໍ່ສາມາດປ່ຽນສະຖານະໄດ້",
          "This request is in a final status and its status can no longer be changed.",
        )}
      </p>
    );
  }

  const noteRequired = to !== "" && NOTE_REQUIRED_STATUSES.includes(to);
  const noteError = state?.fieldErrors?.note;

  return (
    <form onSubmit={submitWithoutReset(action)} className="space-y-3">
      <input type="hidden" name="requestId" value={requestId} />
      <div>
        <label htmlFor="to" className={labelClass}>
          {t("เปลี่ยนสถานะเป็น", "ປ່ຽນສະຖານະເປັນ", "Change status to")}
        </label>
        <select id="to" name="to" value={to} onChange={(e) => setTo(e.target.value as RequestStatus)} className={inputClass}>
          {allowed.map((s) => (
            <option key={s} value={s}>
              {t(STATUS_LABEL[s])}
            </option>
          ))}
        </select>
      </div>
      <div>
        <label htmlFor="note" className={labelClass}>
          {t("ข้อความถึงผู้ขอ", "ຂໍ້ຄວາມເຖິງຜູ້ຂໍ", "Message to requester")}
          {noteRequired && <span className="ml-0.5 text-red-600">*</span>}
        </label>
        <textarea
          id="note"
          name="note"
          rows={3}
          maxLength={2000}
          placeholder={
            noteRequired
              ? t(NOTE_HINT[to as RequestStatus] ?? l("ระบุเหตุผล", "ລະບຸເຫດຜົນ", "Enter a reason"))
              : t("ไม่บังคับ", "ບໍ່ບັງຄັບ", "Optional")
          }
          aria-invalid={Boolean(noteError)}
          aria-describedby={noteError ? "note-error" : undefined}
          className={`${inputClass} ${noteError ? inputErrorClass : ""}`}
        />
        {noteError && (
          <p id="note-error" className={errorTextClass}>
            {noteError}
          </p>
        )}
      </div>
      {to === "ON_HOLD" && <p className="text-xs text-amber-700">{t("ระหว่างรอ ระบบจะหยุดนับเวลา SLA", "ໃນລະຫວ່າງລໍຖ້າ ລະບົບຈະຢຸດນັບເວລາ SLA", "While on hold, the system pauses the SLA clock.")}</p>}
      {state?.error && (
        <p role="alert" className={errorTextClass}>
          {state.error}
        </p>
      )}
      <button type="submit" disabled={pending} className={`${btnPrimary} w-full`}>
        {pending ? t("กำลังบันทึก...", "ກຳລັງບັນທຶກ...", "Saving...") : t("บันทึกสถานะ", "ບັນທຶກສະຖານະ", "Save status")}
      </button>
    </form>
  );
}

function ApproverForm({ requestId, approverId, approvers }: { requestId: string; approverId: string | null; approvers: Person[] }) {
  const t = useT();
  const [state, action, pending] = useActionState(reassignApprover, undefined);
  const [value, setValue] = useState(approverId ?? "");

  return (
    <form onSubmit={submitWithoutReset(action)} className="space-y-3">
      <input type="hidden" name="requestId" value={requestId} />
      <div>
        <label htmlFor="approverId" className={labelClass}>
          {t("ผู้อนุมัติ (หัวหน้างาน)", "ຜູ້ອະນຸມັດ (ຫົວໜ້າ)", "Approver (manager)")}
        </label>
        <select id="approverId" name="approverId" value={value} onChange={(e) => setValue(e.target.value)} className={inputClass}>
          {approvers.map((a) => (
            <option key={a.id} value={a.id}>
              {a.name}
            </option>
          ))}
        </select>
      </div>
      {state?.error && (
        <p role="alert" className={errorTextClass}>
          {state.error}
        </p>
      )}
      <button type="submit" disabled={pending || value === approverId} className={`${btnSecondary} w-full`}>
        {pending ? t("กำลังบันทึก...", "ກຳລັງບັນທຶກ...", "Saving...") : t("เปลี่ยนผู้อนุมัติ", "ປ່ຽນຜູ້ອະນຸມັດ", "Change approver")}
      </button>
    </form>
  );
}

function SlaTierForm({ requestId, slaTier }: { requestId: string; slaTier: SlaTier }) {
  const t = useT();
  const [state, action, pending] = useActionState(changeSlaTier, undefined);
  const [value, setValue] = useState<SlaTier>(slaTier);

  return (
    <form onSubmit={submitWithoutReset(action)} className="space-y-3">
      <input type="hidden" name="requestId" value={requestId} />
      <div>
        <label htmlFor="tier" className={labelClass}>
          {t("ระดับ SLA", "ລະດັບ SLA", "SLA level")}
        </label>
        <select id="tier" name="tier" value={value} onChange={(e) => setValue(e.target.value as SlaTier)} className={inputClass}>
          {SLA_TIERS.map((tier) => (
            <option key={tier} value={tier}>
              {SLA_TIER_DEF[tier].label}
            </option>
          ))}
        </select>
        <p className="mt-1.5 text-xs text-slate-500">{t(SLA_TIER_DEF[value].description)}</p>
      </div>
      {state?.error && (
        <p role="alert" className={errorTextClass}>
          {state.error}
        </p>
      )}
      <button type="submit" disabled={pending || value === slaTier} className={`${btnSecondary} w-full`}>
        {pending ? t("กำลังบันทึก...", "ກຳລັງບັນທຶກ...", "Saving...") : t("บันทึกระดับ SLA", "ບັນທຶກລະດັບ SLA", "Save SLA level")}
      </button>
    </form>
  );
}
