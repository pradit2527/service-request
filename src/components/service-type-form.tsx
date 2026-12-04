"use client";

import Link from "next/link";
import { useActionState, useState } from "react";
import { ImagePlus, Plus, Trash2 } from "lucide-react";
import { saveServiceType } from "@/app/actions/service-types";
import { useLang, useT } from "@/components/lang-provider";
import { TypeIcon } from "@/components/type-icon";
import { l, type Localized } from "@/lib/i18n";
import { REQUEST_CATEGORIES } from "@/lib/request-types";
import {
  MAX_ICON_BYTES,
  SERVICE_TYPE_COLORS,
  SERVICE_TYPE_COLOR_KEYS,
  formatOptionLines,
  parseOptionLines,
  suggestKey,
  type ServiceTypeColor,
  type StoredField,
} from "@/lib/service-types";
import { SLA_TIERS, SLA_TIER_DEF, type SlaTier } from "@/lib/sla";
import { btnDanger, btnPrimary, btnSecondary, btnTiny, cardClass, errorTextClass, helpTextClass, inputClass, inputErrorClass, labelClass } from "@/lib/ui";

export type ServiceTypeFormValues = {
  id: string;
  key: string;
  categoryKey: string;
  name: Localized;
  description: Localized;
  slaTier: SlaTier;
  color: ServiceTypeColor;
  sortOrder: number;
  isActive: boolean;
  fields: StoredField[];
  iconUrl: string | null;
};

const KINDS = ["text", "textarea", "select", "number", "date"] as const;

/** The example shown in the empty options box: on purpose in all three languages, since each line holds all three. */
const OPTIONS_EXAMPLE = formatOptionLines([
  { value: "yes", label: l("ใช่", "ແມ່ນ", "Yes") },
  { value: "no", label: l("ไม่", "ບໍ່", "No") },
]);

/** A field as the editor holds it: options are typed as lines, the rest as in the stored shape. */
type EditableField = {
  name: string;
  kind: (typeof KINDS)[number];
  required: boolean;
  label: Localized;
  help: Localized;
  optionLines: string;
  min: string;
  max: string;
};

function toEditable(field: StoredField): EditableField {
  return {
    name: field.name,
    kind: field.kind,
    required: field.required ?? false,
    label: field.label,
    help: field.help ?? { th: "", lo: "", en: "" },
    optionLines: formatOptionLines(field.options),
    min: field.min === undefined ? "" : String(field.min),
    max: field.max === undefined ? "" : String(field.max),
  };
}

function toStored(field: EditableField): StoredField {
  const hasHelp = field.help.th || field.help.lo || field.help.en;
  return {
    name: field.name.trim(),
    kind: field.kind,
    required: field.required,
    label: { th: field.label.th.trim(), lo: field.label.lo.trim(), en: field.label.en.trim() },
    ...(hasHelp ? { help: { th: field.help.th.trim() || field.help.en.trim(), lo: field.help.lo.trim() || field.help.en.trim(), en: field.help.en.trim() || field.help.th.trim() } } : {}),
    ...(field.kind === "select" ? { options: parseOptionLines(field.optionLines) } : {}),
    ...(field.kind === "number" && field.min.trim() !== "" ? { min: Number(field.min) } : {}),
    ...(field.kind === "number" && field.max.trim() !== "" ? { max: Number(field.max) } : {}),
  };
}

const EMPTY_FIELD: EditableField = { name: "", kind: "text", required: false, label: { th: "", lo: "", en: "" }, help: { th: "", lo: "", en: "" }, optionLines: "", min: "", max: "" };

function TriInput({
  id,
  label,
  values,
  onChange,
  errors,
  rows,
}: {
  id: string;
  label: string;
  values: Localized;
  onChange: (next: Localized) => void;
  errors: Record<string, string>;
  rows?: number;
}) {
  const t = useT();
  const langs: { key: keyof Localized; name: string }[] = [
    { key: "th", name: t("ไทย", "ໄທ", "Thai") },
    { key: "lo", name: t("ลาว", "ລາວ", "Lao") },
    { key: "en", name: t("อังกฤษ", "ອັງກິດ", "English") },
  ];
  const suffix = { th: "Th", lo: "Lo", en: "En" } as const;
  return (
    <fieldset>
      <legend className={labelClass}>{label}</legend>
      <div className="grid gap-3 sm:grid-cols-3">
        {langs.map(({ key, name }) => {
          const fieldId = `${id}${suffix[key]}`;
          const error = errors[fieldId];
          return (
            <div key={key}>
              <label htmlFor={fieldId} className="mb-1 block text-xs text-slate-500">
                {name}
              </label>
              {rows ? (
                <textarea id={fieldId} name={fieldId} rows={rows} value={values[key]} onChange={(e) => onChange({ ...values, [key]: e.target.value })} className={`${inputClass} ${error ? inputErrorClass : ""}`} />
              ) : (
                <input id={fieldId} name={fieldId} value={values[key]} onChange={(e) => onChange({ ...values, [key]: e.target.value })} className={`${inputClass} ${error ? inputErrorClass : ""}`} />
              )}
              {error && <p className={errorTextClass}>{error}</p>}
            </div>
          );
        })}
      </div>
    </fieldset>
  );
}

/**
 * Creates or edits a service type: names and descriptions in the three languages, the group it is listed under,
 * SLA tier, icon (uploaded, with a live preview) or tile colour, and the type-specific fields built row by row.
 * The fields go to the server as one JSON value; everything else as ordinary form fields.
 */
export function ServiceTypeForm({ initial, saved = false }: { initial: ServiceTypeFormValues; saved?: boolean }) {
  const t = useT();
  const lang = useLang();
  const [state, action, pending] = useActionState(saveServiceType, undefined);
  const errors = state?.fieldErrors ?? {};
  const cls = (name: string) => `${inputClass} ${errors[name] ? inputErrorClass : ""}`;

  const [name, setName] = useState(initial.name);
  const [description, setDescription] = useState(initial.description);
  const [key, setKey] = useState(initial.key);
  const [color, setColor] = useState<ServiceTypeColor>(initial.color);
  const [fields, setFields] = useState<EditableField[]>(initial.fields.map(toEditable));
  const [preview, setPreview] = useState<string | null>(initial.iconUrl);
  const [removeIcon, setRemoveIcon] = useState(false);
  const [iconNote, setIconNote] = useState<string | null>(null);

  const isNew = initial.id === "";
  const letter = Array.from((name[lang] || name.en || key).trim())[0]?.toUpperCase() ?? "?";
  const iconShown = removeIcon ? null : preview;

  const updateField = (index: number, patch: Partial<EditableField>) =>
    setFields((prev) => prev.map((field, i) => (i === index ? { ...field, ...patch } : field)));
  const fieldError = (index: number, part: string) => errors[`field.${index}.${part}`];

  const onIconChange = (file: File | null) => {
    setIconNote(null);
    if (!file) return;
    if (file.size > MAX_ICON_BYTES) {
      setIconNote(t("ไฟล์ใหญ่เกิน 512 KB", "ໄຟລ໌ໃຫຍ່ເກີນ 512 KB", "The file is larger than 512 KB"));
      return;
    }
    setRemoveIcon(false);
    setPreview(URL.createObjectURL(file));
  };

  return (
    <form action={action} className="space-y-5">
      <input type="hidden" name="id" value={initial.id} />
      <input type="hidden" name="fields" value={JSON.stringify(fields.map(toStored))} />

      {saved && !state && (
        <p role="status" className="rounded-xl bg-emerald-50 px-4 py-3 text-sm text-emerald-800 ring-1 ring-emerald-200 ring-inset">
          {t("บันทึกประเภทบริการแล้ว", "ບັນທຶກປະເພດບໍລິການແລ້ວ", "Service type saved")}
        </p>
      )}

      {/* 1. Identity */}
      <section className={`${cardClass} space-y-5 p-5 sm:p-6`}>
        <div className="flex items-start gap-4">
          <TypeIcon type="OTHER" size="lg" custom={{ iconUrl: iconShown, color, letter }} />
          <div className="min-w-0 flex-1">
            <h3 className="font-semibold text-slate-900">{t("ชื่อและคำอธิบาย", "ຊື່ ແລະ ຄຳອະທິບາຍ", "Name and description")}</h3>
            <p className="text-xs text-slate-500">
              {t("แสดงเป็นการ์ดบนหน้าสร้างคำขอ ตามภาษาที่ผู้ใช้เลือก", "ສະແດງເປັນກາດໃນໜ້າສ້າງຄຳຂໍ ຕາມພາສາທີ່ຜູ້ໃຊ້ເລືອກ", "Shown as a card on the new-request page, in the language the person chose")}
            </p>
          </div>
        </div>

        <TriInput id="name" label={t("ชื่อประเภทบริการ", "ຊື່ປະເພດບໍລິການ", "Service type name")} values={name} onChange={setName} errors={errors} />
        <TriInput id="desc" label={t("คำอธิบาย (คืออะไร ทำอะไร)", "ຄຳອະທິບາຍ (ແມ່ນຫຍັງ ເຮັດຫຍັງ)", "Description (what it is, what it does)")} values={description} onChange={setDescription} errors={errors} rows={2} />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <label htmlFor="key" className={labelClass}>
              {t("รหัส (ใน URL)", "ລະຫັດ (ໃນ URL)", "Key (in the URL)")}
            </label>
            <input
              id="key"
              name="key"
              value={key}
              onChange={(e) => setKey(e.target.value)}
              placeholder={suggestKey(name.en) || "vpn-access"}
              className={`${cls("key")} font-mono`}
              maxLength={40}
            />
            {errors.key ? <p className={errorTextClass}>{errors.key}</p> : <p className={helpTextClass}>{t("เว้นว่างเพื่อสร้างจากชื่ออังกฤษ", "ເວັ້ນວ່າງເພື່ອສ້າງຈາກຊື່ອັງກິດ", "Leave blank to make one from the English name")}</p>}
          </div>
          <div>
            <label htmlFor="categoryKey" className={labelClass}>
              {t("กลุ่ม", "ກຸ່ມ", "Group")}
            </label>
            <select id="categoryKey" name="categoryKey" defaultValue={initial.categoryKey} className={cls("categoryKey")}>
              {REQUEST_CATEGORIES.map((category) => (
                <option key={category.key} value={category.key}>
                  {t(category.label)}
                </option>
              ))}
            </select>
            {errors.categoryKey && <p className={errorTextClass}>{errors.categoryKey}</p>}
          </div>
          <div>
            <label htmlFor="slaTier" className={labelClass}>
              {t("ระดับ SLA", "ລະດັບ SLA", "SLA tier")}
            </label>
            <select id="slaTier" name="slaTier" defaultValue={initial.slaTier} className={cls("slaTier")}>
              {SLA_TIERS.map((tier) => (
                <option key={tier} value={tier}>
                  {SLA_TIER_DEF[tier].label}
                </option>
              ))}
            </select>
            {errors.slaTier && <p className={errorTextClass}>{errors.slaTier}</p>}
          </div>
          <div>
            <label htmlFor="sortOrder" className={labelClass}>
              {t("ลำดับในกลุ่ม", "ລຳດັບໃນກຸ່ມ", "Order in the group")}
            </label>
            <input id="sortOrder" name="sortOrder" type="number" min={0} max={9999} defaultValue={initial.sortOrder} className={cls("sortOrder")} />
            <p className={helpTextClass}>{t("น้อยมาก่อน ประเภทที่สร้างเองต่อท้ายประเภทมาตรฐาน", "ນ້ອຍມາກ່ອນ ປະເພດທີ່ສ້າງເອງຕໍ່ທ້າຍປະເພດມາດຕະຖານ", "Lowest first; custom types follow the built-in ones")}</p>
          </div>
        </div>

        <label className="inline-flex items-center gap-2 text-sm text-slate-700">
          <input type="hidden" name="isActive" value="off" />
          <input type="checkbox" name="isActive" value="on" defaultChecked={initial.isActive} className="h-4 w-4 rounded border-slate-300 text-indigo-600" />
          {t("แสดงบนหน้าสร้างคำขอ", "ສະແດງໃນໜ້າສ້າງຄຳຂໍ", "Shown on the new-request page")}
        </label>
      </section>

      {/* 2. Icon */}
      <section className={`${cardClass} space-y-4 p-5 sm:p-6`}>
        <div>
          <h3 className="font-semibold text-slate-900">{t("ไอคอน", "ໄອຄອນ", "Icon")}</h3>
          <p className="text-xs text-slate-500">
            {t("อัปโหลด PNG, JPEG, WebP หรือ SVG ขนาดไม่เกิน 512 KB (จัตุรัสจะสวยที่สุด) ถ้าไม่อัปโหลด จะแสดงอักษรตัวแรกบนพื้นสีที่เลือก", "ອັບໂຫຼດ PNG, JPEG, WebP ຫຼື SVG ຂະໜາດບໍ່ເກີນ 512 KB (ຈັດຕຸລັດຈະງາມທີ່ສຸດ) ຖ້າບໍ່ອັບໂຫຼດ ຈະສະແດງຕົວອັກສອນທຳອິດເທິງພື້ນສີທີ່ເລືອກ", "Upload a PNG, JPEG, WebP or SVG of 512 KB or less (square looks best). Without one, the first letter is shown on the chosen colour.")}
          </p>
        </div>
        <div className="flex flex-wrap items-start gap-5">
          <div className="flex items-center gap-3">
            <TypeIcon type="OTHER" size="lg" custom={{ iconUrl: iconShown, color, letter }} />
            <TypeIcon type="OTHER" size="md" custom={{ iconUrl: iconShown, color, letter }} />
            <TypeIcon type="OTHER" size="sm" custom={{ iconUrl: iconShown, color, letter }} />
          </div>
          <div className="min-w-0 flex-1 basis-64 space-y-2">
            <label htmlFor="icon" className={`${btnSecondary} cursor-pointer`}>
              <ImagePlus className="h-4 w-4" aria-hidden />
              {t("เลือกไฟล์ไอคอน", "ເລືອກໄຟລ໌ໄອຄອນ", "Choose an icon file")}
            </label>
            <input id="icon" name="icon" type="file" accept="image/png,image/jpeg,image/webp,image/svg+xml" className="sr-only" onChange={(e) => onIconChange(e.target.files?.[0] ?? null)} />
            {(iconNote || errors.icon) && <p className={errorTextClass}>{iconNote ?? errors.icon}</p>}
            {initial.iconUrl && (
              <label className="inline-flex items-center gap-2 text-sm text-slate-700">
                <input type="checkbox" name="removeIcon" checked={removeIcon} onChange={(e) => setRemoveIcon(e.target.checked)} className="h-4 w-4 rounded border-slate-300 text-indigo-600" />
                {t("ลบไอคอนที่อัปโหลดไว้", "ລຶບໄອຄອນທີ່ອັບໂຫຼດໄວ້", "Remove the uploaded icon")}
              </label>
            )}
          </div>
          <div>
            <p className={labelClass}>{t("สีพื้น (เมื่อไม่มีไอคอน)", "ສີພື້ນ (ເມື່ອບໍ່ມີໄອຄອນ)", "Tile colour (without an icon)")}</p>
            <div className="flex flex-wrap gap-2" role="radiogroup">
              {SERVICE_TYPE_COLOR_KEYS.map((value) => (
                <label key={value} title={t(SERVICE_TYPE_COLORS[value].label)} className="cursor-pointer">
                  <input type="radio" name="color" value={value} checked={color === value} onChange={() => setColor(value)} className="sr-only" />
                  <span className={`block h-8 w-8 rounded-lg bg-linear-to-br ${SERVICE_TYPE_COLORS[value].gradient} ${color === value ? "ring-2 ring-slate-900 ring-offset-2" : "ring-1 ring-slate-200"}`} aria-hidden />
                  <span className="sr-only">{t(SERVICE_TYPE_COLORS[value].label)}</span>
                </label>
              ))}
            </div>
            {errors.color && <p className={errorTextClass}>{errors.color}</p>}
          </div>
        </div>
      </section>

      {/* 3. Fields */}
      <section className={`${cardClass} space-y-4 p-5 sm:p-6`}>
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <h3 className="font-semibold text-slate-900">
              {t("ช่องข้อมูลเฉพาะประเภท", "ຊ່ອງຂໍ້ມູນສະເພາະປະເພດ", "Type-specific fields")}{" "}
              <span className="text-xs font-medium text-slate-400 tabular-nums">· {fields.length}</span>
            </h3>
            <p className="text-xs text-slate-500">
              {t("คำถามเพิ่มเติมที่ผู้ขอต้องตอบในแบบฟอร์มของประเภทนี้ (นอกเหนือจากหัวข้อ เหตุผล และวันที่)", "ຄຳຖາມເພີ່ມເຕີມທີ່ຜູ້ຂໍຕ້ອງຕອບໃນແບບຟອມຂອງປະເພດນີ້ (ນອກເໜືອຈາກຫົວຂໍ້ ເຫດຜົນ ແລະ ວັນທີ)", "Extra questions the requester answers on this type's form (besides the subject, reason and date)")}
            </p>
          </div>
          <button type="button" onClick={() => setFields((prev) => [...prev, EMPTY_FIELD])} className={btnSecondary}>
            <Plus className="h-4 w-4" aria-hidden />
            {t("เพิ่มช่อง", "ເພີ່ມຊ່ອງ", "Add field")}
          </button>
        </div>
        {errors.fields && <p className={errorTextClass}>{errors.fields}</p>}

        {fields.length === 0 ? (
          <p className="rounded-xl bg-slate-50 px-4 py-5 text-center text-sm text-slate-500 ring-1 ring-slate-200 ring-inset">
            {t("ยังไม่มีช่องเพิ่มเติม แบบฟอร์มจะมีเฉพาะหัวข้อ เหตุผล และวันที่ต้องการ", "ຍັງບໍ່ມີຊ່ອງເພີ່ມເຕີມ ແບບຟອມຈະມີສະເພາະຫົວຂໍ້ ເຫດຜົນ ແລະ ວັນທີທີ່ຕ້ອງການ", "No extra fields yet: the form has only the subject, reason and date needed")}
          </p>
        ) : (
          <ol className="space-y-3">
            {fields.map((field, index) => (
              <li key={index} className="space-y-3 rounded-xl bg-slate-50 p-4 ring-1 ring-slate-200 ring-inset">
                <div className="flex flex-wrap items-end gap-3">
                  <span className="flex h-7 w-7 items-center justify-center rounded-full bg-slate-900 text-xs font-semibold text-white">{index + 1}</span>
                  <div className="min-w-40">
                    <label htmlFor={`f${index}-name`} className="mb-1 block text-xs text-slate-500">
                      {t("ชื่อช่อง (a-z, 0-9, _)", "ຊື່ຊ່ອງ (a-z, 0-9, _)", "Field name (a-z, 0-9, _)")}
                    </label>
                    <input
                      id={`f${index}-name`}
                      value={field.name}
                      onChange={(e) => updateField(index, { name: e.target.value.toLowerCase().replace(/[^a-z0-9_]/g, "_") })}
                      className={`${inputClass} py-1.5! font-mono ${fieldError(index, "name") ? inputErrorClass : ""}`}
                      maxLength={40}
                      placeholder="hostname"
                    />
                  </div>
                  <div>
                    <label htmlFor={`f${index}-kind`} className="mb-1 block text-xs text-slate-500">
                      {t("ชนิด", "ຊະນິດ", "Kind")}
                    </label>
                    <select id={`f${index}-kind`} value={field.kind} onChange={(e) => updateField(index, { kind: e.target.value as EditableField["kind"] })} className={`${inputClass} py-1.5!`}>
                      {KINDS.map((kind) => (
                        <option key={kind} value={kind}>
                          {kind === "text" && t("ข้อความสั้น", "ຂໍ້ຄວາມສັ້ນ", "Short text")}
                          {kind === "textarea" && t("ข้อความยาว", "ຂໍ້ຄວາມຍາວ", "Long text")}
                          {kind === "select" && t("เลือกจากรายการ", "ເລືອກຈາກລາຍການ", "Choice list")}
                          {kind === "number" && t("ตัวเลข", "ຕົວເລກ", "Number")}
                          {kind === "date" && t("วันที่", "ວັນທີ", "Date")}
                        </option>
                      ))}
                    </select>
                  </div>
                  <label className="inline-flex items-center gap-2 pb-2 text-sm text-slate-700">
                    <input type="checkbox" checked={field.required} onChange={(e) => updateField(index, { required: e.target.checked })} className="h-4 w-4 rounded border-slate-300 text-indigo-600" />
                    {t("จำเป็นต้องกรอก", "ຈຳເປັນຕ້ອງກອກ", "Required")}
                  </label>
                  <div className="ml-auto flex items-center gap-1">
                    <button type="button" disabled={index === 0} onClick={() => setFields((prev) => { const next = [...prev]; [next[index - 1], next[index]] = [next[index], next[index - 1]]; return next; })} className={`${btnSecondary} ${btnTiny}`} aria-label={t("เลื่อนขึ้น", "ເລື່ອນຂຶ້ນ", "Move up")}>
                      ↑
                    </button>
                    <button type="button" disabled={index === fields.length - 1} onClick={() => setFields((prev) => { const next = [...prev]; [next[index + 1], next[index]] = [next[index], next[index + 1]]; return next; })} className={`${btnSecondary} ${btnTiny}`} aria-label={t("เลื่อนลง", "ເລື່ອນລົງ", "Move down")}>
                      ↓
                    </button>
                    <button type="button" onClick={() => setFields((prev) => prev.filter((_, i) => i !== index))} className={`${btnDanger} ${btnTiny}`}>
                      <Trash2 className="h-3.5 w-3.5" aria-hidden />
                      {t("ลบช่อง", "ລຶບຊ່ອງ", "Remove")}
                    </button>
                  </div>
                </div>
                {fieldError(index, "name") && <p className={errorTextClass}>{fieldError(index, "name")}</p>}

                <div className="grid gap-3 sm:grid-cols-3">
                  {(["th", "lo", "en"] as const).map((code) => (
                    <div key={code}>
                      <label htmlFor={`f${index}-label-${code}`} className="mb-1 block text-xs text-slate-500">
                        {t("ป้ายชื่อ", "ປ້າຍຊື່", "Label")} · {code === "th" ? t("ไทย", "ໄທ", "Thai") : code === "lo" ? t("ลาว", "ລາວ", "Lao") : t("อังกฤษ", "ອັງກິດ", "English")}
                      </label>
                      <input id={`f${index}-label-${code}`} value={field.label[code]} onChange={(e) => updateField(index, { label: { ...field.label, [code]: e.target.value } })} className={`${inputClass} py-1.5! ${fieldError(index, "label") ? inputErrorClass : ""}`} maxLength={100} />
                    </div>
                  ))}
                </div>

                {field.kind === "select" && (
                  <div>
                    <label htmlFor={`f${index}-options`} className="mb-1 block text-xs text-slate-500">
                      {t("ตัวเลือก บรรทัดละหนึ่ง: ค่า | ไทย | ลาว | อังกฤษ", "ຕົວເລືອກ ແຖວລະໜຶ່ງ: ຄ່າ | ໄທ | ລາວ | ອັງກິດ", "Options, one per line: value | Thai | Lao | English")}
                    </label>
                    <textarea id={`f${index}-options`} value={field.optionLines} onChange={(e) => updateField(index, { optionLines: e.target.value })} rows={3} className={`${inputClass} font-mono text-xs ${fieldError(index, "options") ? inputErrorClass : ""}`} placeholder={OPTIONS_EXAMPLE} />
                    {fieldError(index, "options") && <p className={errorTextClass}>{fieldError(index, "options")}</p>}
                  </div>
                )}

                {field.kind === "number" && (
                  <div className="flex flex-wrap gap-3">
                    <div>
                      <label htmlFor={`f${index}-min`} className="mb-1 block text-xs text-slate-500">
                        {t("ค่าต่ำสุด", "ຄ່າຕ່ຳສຸດ", "Minimum")}
                      </label>
                      <input id={`f${index}-min`} type="number" value={field.min} onChange={(e) => updateField(index, { min: e.target.value })} className={`${inputClass} w-32 py-1.5!`} />
                    </div>
                    <div>
                      <label htmlFor={`f${index}-max`} className="mb-1 block text-xs text-slate-500">
                        {t("ค่าสูงสุด", "ຄ່າສູງສຸດ", "Maximum")}
                      </label>
                      <input id={`f${index}-max`} type="number" value={field.max} onChange={(e) => updateField(index, { max: e.target.value })} className={`${inputClass} w-32 py-1.5!`} />
                    </div>
                    {fieldError(index, "range") && <p className={`${errorTextClass} self-end`}>{fieldError(index, "range")}</p>}
                  </div>
                )}

                <div className="grid gap-3 sm:grid-cols-3">
                  {(["th", "lo", "en"] as const).map((code) => (
                    <div key={code}>
                      <label htmlFor={`f${index}-help-${code}`} className="mb-1 block text-xs text-slate-500">
                        {t("คำแนะนำใต้ช่อง (ไม่บังคับ)", "ຄຳແນະນຳໃຕ້ຊ່ອງ (ບໍ່ບັງຄັບ)", "Help text (optional)")} · {code.toUpperCase()}
                      </label>
                      <input id={`f${index}-help-${code}`} value={field.help[code]} onChange={(e) => updateField(index, { help: { ...field.help, [code]: e.target.value } })} className={`${inputClass} py-1.5!`} maxLength={200} />
                    </div>
                  ))}
                </div>
              </li>
            ))}
          </ol>
        )}
      </section>

      {state?.error && (
        <p role="alert" className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700 ring-1 ring-red-200 ring-inset">
          {state.error}
        </p>
      )}

      <div className="flex flex-wrap items-center gap-3">
        <button type="submit" disabled={pending} className={btnPrimary}>
          {pending ? t("กำลังบันทึก...", "ກຳລັງບັນທຶກ...", "Saving...") : isNew ? t("สร้างประเภทบริการ", "ສ້າງປະເພດບໍລິການ", "Create service type") : t("บันทึก", "ບັນທຶກ", "Save")}
        </button>
        <Link href="/admin/service-types" className={btnSecondary}>
          {t("กลับไปรายการ", "ກັບໄປລາຍການ", "Back to the list")}
        </Link>
      </div>
    </form>
  );
}
