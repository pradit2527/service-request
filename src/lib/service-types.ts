// Rules for the service types an administrator adds (tbl_service_types), with no database access so they can be
// unit-tested: what a valid definition looks like, the icon limits, and how a stored row turns into the field
// definitions and labels the rest of the app uses.

import { z } from "zod";
import { l, type Localized } from "./i18n";
import { REQUEST_TYPE_DEFS, type FieldDef, type RequestType } from "./request-types";

/** Colours of the icon tile when no icon was uploaded: the same gradients the built-in types use. */
export const SERVICE_TYPE_COLORS = {
  indigo: { label: l("น้ำเงินม่วง", "ນ້ຳເງິນມ່ວງ", "Indigo"), gradient: "from-indigo-400 to-blue-600", shadow: "shadow-indigo-500/30" },
  violet: { label: l("ม่วง", "ມ່ວງ", "Violet"), gradient: "from-violet-400 to-purple-600", shadow: "shadow-violet-500/30" },
  sky: { label: l("ฟ้า", "ຟ້າ", "Sky"), gradient: "from-sky-400 to-cyan-600", shadow: "shadow-sky-500/30" },
  teal: { label: l("เขียวน้ำทะเล", "ຂຽວນ້ຳທະເລ", "Teal"), gradient: "from-teal-400 to-cyan-600", shadow: "shadow-teal-500/30" },
  emerald: { label: l("เขียว", "ຂຽວ", "Emerald"), gradient: "from-emerald-400 to-green-600", shadow: "shadow-emerald-500/30" },
  amber: { label: l("เหลืองทอง", "ເຫຼືອງທອງ", "Amber"), gradient: "from-amber-400 to-yellow-600", shadow: "shadow-amber-500/30" },
  orange: { label: l("ส้ม", "ສົ້ມ", "Orange"), gradient: "from-orange-400 to-rose-500", shadow: "shadow-orange-500/30" },
  rose: { label: l("ชมพูแดง", "ບົວແດງ", "Rose"), gradient: "from-rose-400 to-red-500", shadow: "shadow-rose-500/30" },
  slate: { label: l("เทา", "ເທົາ", "Slate"), gradient: "from-slate-400 to-slate-600", shadow: "shadow-slate-500/25" },
} as const;
export type ServiceTypeColor = keyof typeof SERVICE_TYPE_COLORS;
export const SERVICE_TYPE_COLOR_KEYS = Object.keys(SERVICE_TYPE_COLORS) as ServiceTypeColor[];

export function isServiceTypeColor(value: unknown): value is ServiceTypeColor {
  return typeof value === "string" && value in SERVICE_TYPE_COLORS;
}

/** The uploaded icon: these media types, at most this many bytes. SVG is served with a sandboxing policy. */
export const ICON_MEDIA_TYPES = ["image/png", "image/jpeg", "image/webp", "image/svg+xml"] as const;
export const MAX_ICON_BYTES = 512 * 1024;

export function isIconMediaType(value: string): value is (typeof ICON_MEDIA_TYPES)[number] {
  return (ICON_MEDIA_TYPES as readonly string[]).includes(value);
}

export type IconProblem = "type" | "size";

export function iconProblem(file: { type: string; size: number }): IconProblem | null {
  if (!isIconMediaType(file.type)) return "type";
  if (file.size > MAX_ICON_BYTES) return "size";
  return null;
}

export const ICON_PROBLEM_LABEL: Record<IconProblem, Localized> = {
  type: l("ไอคอนต้องเป็นไฟล์ PNG, JPEG, WebP หรือ SVG", "ໄອຄອນຕ້ອງເປັນໄຟລ໌ PNG, JPEG, WebP ຫຼື SVG", "The icon must be a PNG, JPEG, WebP or SVG file"),
  size: l("ไอคอนต้องมีขนาดไม่เกิน 512 KB", "ໄອຄອນຕ້ອງມີຂະໜາດບໍ່ເກີນ 512 KB", "The icon must be 512 KB or smaller"),
};

/** The key in the URL: 2–40 lowercase letters, digits and single dashes, e.g. "vpn-access". */
export const KEY_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
export const MAX_KEY_LENGTH = 40;

export function isServiceTypeKey(value: string): boolean {
  return value.length >= 2 && value.length <= MAX_KEY_LENGTH && KEY_PATTERN.test(value);
}

/** A key suggested from the English name: "VPN Access (remote)" → "vpn-access-remote". Empty when nothing Latin is left. */
export function suggestKey(name: string): string {
  return name
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, MAX_KEY_LENGTH)
    .replace(/-+$/g, "");
}

// ---------------------------------------------------------------------------------------------
// Stored shape
// ---------------------------------------------------------------------------------------------

const localized = z.object({
  th: z.string().trim().min(1).max(300),
  lo: z.string().trim().min(1).max(300),
  en: z.string().trim().min(1).max(300),
});

const option = z.object({ value: z.string().trim().min(1).max(60), label: localized });

/** One type-specific field as stored in `fields`: the same shape as the built-in FieldDef, labels in three languages. */
export const storedFieldSchema = z.object({
  name: z.string().regex(/^[a-z][a-z0-9_]{0,39}$/),
  label: localized,
  kind: z.enum(["text", "textarea", "select", "number", "date"]),
  required: z.boolean().optional(),
  options: z.array(option).max(30).optional(),
  placeholder: localized.optional(),
  help: localized.optional(),
  min: z.number().int().optional(),
  max: z.number().int().optional(),
});
export type StoredField = z.infer<typeof storedFieldSchema>;

export const storedFieldsSchema = z.array(storedFieldSchema).max(30);

/**
 * Reads the fields of a stored row; anything unreadable gives no fields rather than a broken form. A StoredField
 * is a FieldDef, so the result goes straight to the form and the validators.
 */
export function parseStoredFields(json: unknown): StoredField[] {
  const parsed = storedFieldsSchema.safeParse(json);
  return parsed.success ? parsed.data : [];
}

/** A compile-time check that every stored field is a usable FieldDef. */
export const storedFieldIsFieldDef: (field: StoredField) => FieldDef = (field) => field;

export function parseLocalized(json: unknown, fallback = ""): Localized {
  const parsed = localized.safeParse(json);
  return parsed.success ? parsed.data : l(fallback, fallback, fallback);
}

export type FieldProblem = { index: number; field: "name" | "label" | "options" | "range"; message: Localized };

/**
 * Checks a list of fields as the editor submits them: every name unique, a select with at least one option whose
 * values are unique, and a number range that is the right way round. Returns the first problem of each field.
 */
export function fieldProblems(fields: StoredField[]): FieldProblem[] {
  const problems: FieldProblem[] = [];
  const seen = new Set<string>();
  fields.forEach((field, index) => {
    if (seen.has(field.name)) {
      problems.push({ index, field: "name", message: l("ชื่อช่องซ้ำกับช่องอื่น", "ຊື່ຊ່ອງຊ້ຳກັບຊ່ອງອື່ນ", "Another field already has this name") });
      return;
    }
    seen.add(field.name);
    if (field.kind === "select") {
      const values = (field.options ?? []).map((o) => o.value);
      if (values.length === 0) {
        problems.push({ index, field: "options", message: l("ช่องแบบเลือกต้องมีตัวเลือกอย่างน้อย 1 ตัว", "ຊ່ອງແບບເລືອກຕ້ອງມີຕົວເລືອກຢ່າງໜ້ອຍ 1 ຕົວ", "A select field needs at least one option") });
      } else if (new Set(values).size !== values.length) {
        problems.push({ index, field: "options", message: l("ค่าของตัวเลือกซ้ำกัน", "ຄ່າຂອງຕົວເລືອກຊ້ຳກັນ", "Two options have the same value") });
      }
    }
    if (field.kind === "number" && field.min !== undefined && field.max !== undefined && field.min > field.max) {
      problems.push({ index, field: "range", message: l("ค่าต่ำสุดต้องไม่มากกว่าค่าสูงสุด", "ຄ່າຕ່ຳສຸດຕ້ອງບໍ່ຫຼາຍກວ່າຄ່າສູງສຸດ", "The minimum cannot be above the maximum") });
    }
  });
  return problems;
}

/**
 * Options typed one per line as "value | Thai | Lao | English" (a line with one part uses it for everything).
 * Blank lines are skipped.
 */
export function parseOptionLines(text: string): { value: string; label: Localized }[] {
  return text
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean)
    .map((line) => {
      const [value, th, lo, en] = line.split("|").map((part) => part.trim());
      return { value, label: l(th || value, lo || th || value, en || th || value) };
    })
    .filter((o) => o.value !== "");
}

export function formatOptionLines(options: { value: string; label: Localized }[] | undefined): string {
  return (options ?? []).map((o) => `${o.value} | ${o.label.th} | ${o.label.lo} | ${o.label.en}`).join("\n");
}

// ---------------------------------------------------------------------------------------------
// What the pages need from a row
// ---------------------------------------------------------------------------------------------

/** The columns a list or a request row carries about its service type (never the icon bytes). */
export type ServiceTypeBadge = {
  id: string;
  key: string;
  name: unknown;
  iconType: string | null;
  color: string;
  updatedAt: Date;
};

export function serviceTypeName(row: Pick<ServiceTypeBadge, "name" | "key">): Localized {
  return parseLocalized(row.name, row.key);
}

/** The URL of the uploaded icon, cache-busted by the row's last change; null when none was uploaded. */
export function serviceTypeIconUrl(row: Pick<ServiceTypeBadge, "id" | "iconType" | "updatedAt">): string | null {
  return row.iconType ? `/api/service-types/${row.id}/icon?v=${row.updatedAt.getTime()}` : null;
}

/** What TypeIcon needs to draw a custom type: the uploaded icon, or a coloured tile with the first letter. */
export type CustomIcon = { iconUrl: string | null; color: ServiceTypeColor; letter: string };

export function customIcon(row: ServiceTypeBadge, lang: "th" | "lo" | "en"): CustomIcon {
  const name = serviceTypeName(row)[lang] || row.key;
  return {
    iconUrl: serviceTypeIconUrl(row),
    color: isServiceTypeColor(row.color) ? row.color : "indigo",
    letter: Array.from(name.trim())[0]?.toUpperCase() ?? "?",
  };
}

/** The name of what a request was filed under: its service type when it has one, else the built-in type. */
export function requestTypeLabel(row: { type: RequestType; serviceType?: Pick<ServiceTypeBadge, "name" | "key"> | null }): Localized {
  return row.serviceType ? serviceTypeName(row.serviceType) : REQUEST_TYPE_DEFS[row.type].label;
}

/** The custom icon for TypeIcon, or null for a built-in type. */
export function requestIcon(row: { serviceType?: ServiceTypeBadge | null }, lang: "th" | "lo" | "en"): CustomIcon | null {
  return row.serviceType ? customIcon(row.serviceType, lang) : null;
}
