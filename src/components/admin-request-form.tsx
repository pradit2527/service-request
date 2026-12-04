"use client";

import Link from "next/link";
import { useActionState, useState } from "react";
import { saveRequestByAdmin } from "@/app/actions/admin-requests";
import { useT } from "@/components/lang-provider";
import { PRIORITIES, PRIORITY_LABEL, ROLE_LABEL, type Priority, type Role } from "@/lib/labels";
import { REQUEST_CATEGORIES, REQUEST_TYPE_DEFS, visibleFieldNamesOf, type FieldDef, type RequestType } from "@/lib/request-types";
import { SLA_TIERS, SLA_TIER_DEF, type SlaTier } from "@/lib/sla";
import { CURRENT_STATUSES, STATUS_LABEL, type RequestStatus } from "@/lib/status";
import { submitWithoutReset } from "@/lib/submit-without-reset";
import { btnPrimary, btnSecondary, cardClass, errorTextClass, helpTextClass, inputClass, inputErrorClass, labelClass } from "@/lib/ui";

export type Person = { id: string; name: string; department: string | null; role: Role; isActive: boolean };

export type FullEditableRequest = {
  id: string;
  requestNo: string;
  type: RequestType;
  details: Record<string, string>;
  title: string;
  description: string;
  priority: Priority;
  /** YYYY-MM-DD */
  neededBy: string;
  requestedForName: string;
  status: RequestStatus;
  slaTier: SlaTier;
  requesterId: string;
  approverId: string;
  assigneeId: string;
};

function personText(person: Person): string {
  return `${person.name}${person.department ? ` (${person.department})` : ""}`;
}

function SectionTitle({ title, hint }: { title: string; hint?: string }) {
  return (
    <div className="border-b border-slate-100 pb-3">
      <h3 className="font-semibold text-slate-900">{title}</h3>
      {hint && <p className="mt-0.5 text-xs text-slate-500">{hint}</p>}
    </div>
  );
}

/**
 * The full editor of a request for system management: every field, including the ones the workflow normally sets
 * (type and its details, requester, approver, assignee, status, SLA tier). `people` are all users; the dropdowns
 * narrow them by role. The current holder of a field stays selectable even when deactivated, so saving another
 * field never silently changes them.
 */
export function AdminRequestForm({
  request,
  people,
  saved = false,
  serviceType = null,
}: {
  request: FullEditableRequest;
  people: Person[];
  saved?: boolean;
  /** Set when the request was filed under a service type an administrator added: its name and its own fields. */
  serviceType?: { name: string; fields: FieldDef[] } | null;
}) {
  const t = useT();
  const [state, action, pending] = useActionState(saveRequestByAdmin, undefined);
  const errors = state?.fieldErrors ?? {};
  const field = (name: string) => `${inputClass} ${errors[name] ? inputErrorClass : ""}`;

  const [type, setType] = useState<RequestType>(request.type);
  const [details, setDetails] = useState<Record<string, string>>(request.details);
  const [status, setStatus] = useState<RequestStatus>(request.status);
  const fields = serviceType ? serviceType.fields : REQUEST_TYPE_DEFS[type].fields;
  const visible = visibleFieldNamesOf(fields, details);

  const isCurrent = (id: string) => id !== "" && [request.requesterId, request.approverId, request.assigneeId].includes(id);
  const active = people.filter((person) => person.isActive || isCurrent(person.id));
  const managers = active.filter((person) => person.role === "MANAGER" || person.id === request.approverId);
  const staff = active.filter((person) => person.role === "IT_STAFF" || person.role === "ADMIN" || person.id === request.assigneeId);
  // A deactivated person is only offered where they already are.
  const label = (person: Person) => (person.isActive ? personText(person) : `${personText(person)} · ${t("ปิดการใช้งาน", "ປິດການໃຊ້ງານ", "deactivated")}`);
  const statuses = CURRENT_STATUSES.includes(request.status) ? CURRENT_STATUSES : [request.status, ...CURRENT_STATUSES];

  return (
    <form onSubmit={submitWithoutReset(action)} className="space-y-5" noValidate>
      <input type="hidden" name="requestId" value={request.id} />

      {saved && !state && (
        <p role="status" className="rounded-xl bg-emerald-50 px-4 py-3 text-sm text-emerald-800 ring-1 ring-emerald-200 ring-inset">
          {t("บันทึกคำขอแล้ว", "ບັນທຶກຄຳຂໍແລ້ວ", "Request saved")}
        </p>
      )}

      {/* 1. Who and where it stands */}
      <section className={`${cardClass} space-y-4 p-5 sm:p-6`}>
        <SectionTitle
          title={t("ผู้เกี่ยวข้องและสถานะ", "ຜູ້ກ່ຽວຂ້ອງ ແລະ ສະຖານະ", "People and status")}
          hint={t(
            "การเปลี่ยนสถานะจากหน้านี้ข้ามขั้นตอนปกติ ระบบจะบันทึกลงประวัติและปรับนาฬิกา SLA ให้เหมือนการเปลี่ยนตามขั้นตอน",
            "ການປ່ຽນສະຖານະຈາກໜ້ານີ້ຂ້າມຂັ້ນຕອນປົກກະຕິ ລະບົບຈະບັນທຶກລົງປະຫວັດ ແລະ ປັບໂມງ SLA ໃຫ້ຄືການປ່ຽນຕາມຂັ້ນຕອນ",
            "A status change here skips the normal workflow. It is written to the history and the SLA clocks are adjusted as if it had followed the workflow.",
          )}
        />
        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="requesterId" className={labelClass}>
              {t("ผู้ขอ", "ຜູ້ຂໍ", "Requester")}
            </label>
            <select id="requesterId" name="requesterId" defaultValue={request.requesterId} className={field("requesterId")}>
              {active.map((person) => (
                <option key={person.id} value={person.id}>
                  {label(person)} · {t(ROLE_LABEL[person.role])}
                </option>
              ))}
            </select>
            {errors.requesterId && <p className={errorTextClass}>{errors.requesterId}</p>}
          </div>

          <div>
            <label htmlFor="status" className={labelClass}>
              {t("สถานะ", "ສະຖານະ", "Status")}
            </label>
            <select id="status" name="status" value={status} onChange={(e) => setStatus(e.target.value as RequestStatus)} className={field("status")}>
              {statuses.map((value) => (
                <option key={value} value={value}>
                  {t(STATUS_LABEL[value])}
                </option>
              ))}
            </select>
            {errors.status && <p className={errorTextClass}>{errors.status}</p>}
          </div>

          <div>
            <label htmlFor="approverId" className={labelClass}>
              {t("ผู้อนุมัติ (หัวหน้างาน)", "ຜູ້ອະນຸມັດ (ຫົວໜ້າ)", "Approver (manager)")}
            </label>
            <select id="approverId" name="approverId" defaultValue={request.approverId} className={field("approverId")}>
              <option value="">{t("— ไม่มีผู้อนุมัติ —", "— ບໍ່ມີຜູ້ອະນຸມັດ —", "— No approver —")}</option>
              {managers.map((person) => (
                <option key={person.id} value={person.id}>
                  {label(person)}
                </option>
              ))}
            </select>
            {errors.approverId ? (
              <p className={errorTextClass}>{errors.approverId}</p>
            ) : (
              status === "PENDING_APPROVAL" && <p className={helpTextClass}>{t("คำขอที่รอหัวหน้าอนุมัติต้องมีผู้อนุมัติ", "ຄຳຂໍທີ່ລໍຖ້າຫົວໜ້າອະນຸມັດຕ້ອງມີຜູ້ອະນຸມັດ", "A request waiting for approval needs an approver")}</p>
            )}
          </div>

          <div>
            <label htmlFor="assigneeId" className={labelClass}>
              {t("ผู้รับผิดชอบ (ทีม IT)", "ຜູ້ຮັບຜິດຊອບ (ທີມ IT)", "Assignee (IT team)")}
            </label>
            <select id="assigneeId" name="assigneeId" defaultValue={request.assigneeId} className={field("assigneeId")}>
              <option value="">{t("— ยังไม่มอบหมาย —", "— ຍັງບໍ່ມອບໝາຍ —", "— Not assigned —")}</option>
              {staff.map((person) => (
                <option key={person.id} value={person.id}>
                  {label(person)}
                </option>
              ))}
            </select>
            {errors.assigneeId && <p className={errorTextClass}>{errors.assigneeId}</p>}
          </div>

          <div>
            <label htmlFor="slaTier" className={labelClass}>
              {t("ระดับ SLA", "ລະດັບ SLA", "SLA tier")}
            </label>
            <select id="slaTier" name="slaTier" defaultValue={request.slaTier} className={field("slaTier")}>
              {SLA_TIERS.map((tier) => (
                <option key={tier} value={tier}>
                  {SLA_TIER_DEF[tier].label}
                </option>
              ))}
            </select>
            {errors.slaTier ? (
              <p className={errorTextClass}>{errors.slaTier}</p>
            ) : (
              <p className={helpTextClass}>{t("เปลี่ยนระดับแล้วกำหนดส่งจะถูกคำนวณใหม่จากวันที่ยื่น", "ປ່ຽນລະດັບແລ້ວກຳນົດສົ່ງຈະຖືກຄິດໄລ່ໃໝ່ຈາກວັນທີຍື່ນ", "Changing the tier recalculates the due dates from the submission date")}</p>
            )}
          </div>

          <div>
            <label htmlFor="priority" className={labelClass}>
              {t("ความสำคัญ", "ຄວາມສຳຄັນ", "Priority")}
            </label>
            <select id="priority" name="priority" defaultValue={request.priority} className={field("priority")}>
              {PRIORITIES.map((priority) => (
                <option key={priority} value={priority}>
                  {t(PRIORITY_LABEL[priority])}
                </option>
              ))}
            </select>
            {errors.priority && <p className={errorTextClass}>{errors.priority}</p>}
          </div>
        </div>
      </section>

      {/* 2. What is asked for */}
      <section className={`${cardClass} space-y-4 p-5 sm:p-6`}>
        <SectionTitle title={t("รายละเอียดคำขอ", "ລາຍລະອຽດຄຳຂໍ", "Request details")} />
        <div>
          <label htmlFor="type" className={labelClass}>
            {t("ประเภทคำขอ", "ປະເພດຄຳຂໍ", "Request type")}
          </label>
          {serviceType ? (
            <>
              <input type="hidden" name="type" value={type} />
              <p id="type" className={`${inputClass} bg-slate-50 text-slate-700`}>{serviceType.name}</p>
              <p className={helpTextClass}>{t("ประเภทบริการที่สร้างเองในหน้าจัดการระบบ เปลี่ยนประเภทจากหน้านี้ไม่ได้", "ປະເພດບໍລິການທີ່ສ້າງເອງໃນໜ້າຈັດການລະບົບ ປ່ຽນປະເພດຈາກໜ້ານີ້ບໍ່ໄດ້", "A service type added in system management; the type cannot be changed here")}</p>
            </>
          ) : (
          <select
            id="type"
            name="type"
            value={type}
            onChange={(e) => {
              setType(e.target.value as RequestType);
              setDetails({});
            }}
            className={field("type")}
          >
            {REQUEST_CATEGORIES.map((category) => (
              <optgroup key={category.key} label={t(category.label)}>
                {category.types.map((value) => (
                  <option key={value} value={value}>
                    {t(REQUEST_TYPE_DEFS[value].label)}
                  </option>
                ))}
              </optgroup>
            ))}
          </select>
          )}
          {errors.type ? (
            <p className={errorTextClass}>{errors.type}</p>
          ) : (
            !serviceType && type !== request.type && (
              <p className={helpTextClass}>
                {t("เปลี่ยนประเภทแล้ว ข้อมูลเฉพาะประเภทเดิมจะถูกแทนที่ด้วยที่กรอกด้านล่าง", "ປ່ຽນປະເພດແລ້ວ ຂໍ້ມູນສະເພາະປະເພດເດີມຈະຖືກແທນທີ່ດ້ວຍທີ່ກອກລຸ່ມນີ້", "The type has changed: the old type-specific details are replaced by what you enter below")}
              </p>
            )
          )}
        </div>

        <div>
          <label htmlFor="title" className={labelClass}>
            {t("หัวข้อ", "ຫົວຂໍ້", "Subject")}
          </label>
          <input id="title" name="title" defaultValue={request.title} maxLength={150} className={field("title")} />
          {errors.title && <p className={errorTextClass}>{errors.title}</p>}
        </div>

        <div>
          <label htmlFor="description" className={labelClass}>
            {t("เหตุผลและความจำเป็น", "ເຫດຜົນ ແລະ ຄວາມຈຳເປັນ", "Reason and justification")}
          </label>
          <textarea id="description" name="description" defaultValue={request.description} rows={5} maxLength={5000} className={field("description")} />
          {errors.description && <p className={errorTextClass}>{errors.description}</p>}
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="neededBy" className={labelClass}>
              {t("ต้องการใช้งานภายใน", "ຕ້ອງການໃຊ້ງານພາຍໃນ", "Needed by")}
            </label>
            <input id="neededBy" name="neededBy" type="date" defaultValue={request.neededBy} className={field("neededBy")} />
            {errors.neededBy && <p className={errorTextClass}>{errors.neededBy}</p>}
          </div>
          <div>
            <label htmlFor="requestedForName" className={labelClass}>
              {t("ผู้ใช้งานจริง (ถ้าขอให้ผู้อื่น)", "ຜູ້ໃຊ້ງານຈິງ (ຖ້າຂໍໃຫ້ຜູ້ອື່ນ)", "Actual user (if requested for someone else)")}
            </label>
            <input id="requestedForName" name="requestedForName" defaultValue={request.requestedForName} maxLength={150} className={field("requestedForName")} />
            {errors.requestedForName && <p className={errorTextClass}>{errors.requestedForName}</p>}
          </div>
        </div>
      </section>

      {/* 3. Type-specific fields, the same ones the new-request form shows for this type */}
      {fields.length > 0 && (
        <section className={`${cardClass} space-y-4 p-5 sm:p-6`}>
          <SectionTitle
            title={t("ข้อมูลเฉพาะประเภทคำขอ", "ຂໍ້ມູນສະເພາະຕາມປະເພດຄຳຂໍ", "Type-specific details")}
            hint={t("ช่องที่แสดงจะเปลี่ยนตามคำตอบ", "ຊ່ອງທີ່ສະແດງຈະປ່ຽນຕາມຄຳຕອບ", "The fields shown change based on the answers")}
          />
          <div className="grid gap-4 sm:grid-cols-2">
            {fields
              .filter((def) => visible.has(def.name))
              .map((def) => {
                const id = `d_${def.name}`;
                const value = details[def.name] ?? "";
                const set = (v: string) => setDetails((prev) => ({ ...prev, [def.name]: v }));
                const a11y = { id, name: id, "aria-invalid": Boolean(errors[id]), className: field(id) };
                return (
                  <div key={def.name}>
                    <label htmlFor={id} className={labelClass}>
                      {t(def.label)}
                      {def.required && <span className="ml-0.5 text-red-600">*</span>}
                    </label>
                    {def.kind === "select" ? (
                      <select {...a11y} value={value} onChange={(e) => set(e.target.value)}>
                        <option value="">{t("— เลือก —", "— ເລືອກ —", "— Select —")}</option>
                        {def.options?.map((o) => (
                          <option key={o.value} value={o.value}>
                            {t(o.label)}
                          </option>
                        ))}
                      </select>
                    ) : def.kind === "textarea" ? (
                      <textarea {...a11y} rows={3} value={value} onChange={(e) => set(e.target.value)} />
                    ) : (
                      <input
                        {...a11y}
                        type={def.kind === "number" ? "number" : def.kind === "date" ? "date" : "text"}
                        inputMode={def.kind === "number" ? "numeric" : undefined}
                        min={def.kind === "number" ? def.min : undefined}
                        max={def.kind === "number" ? def.max : undefined}
                        placeholder={def.placeholder ? t(def.placeholder) : undefined}
                        value={value}
                        onChange={(e) => set(e.target.value)}
                      />
                    )}
                    {errors[id] ? <p className={errorTextClass}>{errors[id]}</p> : def.help && <p className={helpTextClass}>{t(def.help)}</p>}
                  </div>
                );
              })}
          </div>
        </section>
      )}

      {state?.error && (
        <p role="alert" className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700 ring-1 ring-red-200 ring-inset">
          {state.error}
        </p>
      )}

      <div className="flex flex-wrap items-center gap-3">
        <button type="submit" disabled={pending} className={btnPrimary}>
          {pending ? t("กำลังบันทึก...", "ກຳລັງບັນທຶກ...", "Saving...") : t("บันทึกทั้งหมด", "ບັນທຶກທັງໝົດ", "Save everything")}
        </button>
        <Link href="/admin/requests" className={btnSecondary}>
          {t("กลับไปรายการคำขอ", "ກັບໄປລາຍການຄຳຂໍ", "Back to requests")}
        </Link>
        <Link href={`/requests/${request.id}`} className="text-sm font-medium text-indigo-600 hover:underline">
          {t("เปิดหน้าคำขอ", "ເປີດໜ້າຄຳຂໍ", "Open the request page")}
        </Link>
      </div>
    </form>
  );
}
