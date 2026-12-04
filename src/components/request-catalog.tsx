"use client";

import { useState } from "react";
import Link from "next/link";
import {
  AppWindow,
  BrainCircuit,
  Cable,
  Clock,
  Cloud,
  Database,
  GraduationCap,
  History,
  KeyRound,
  Laptop,
  LifeBuoy,
  Rocket,
  Search,
  ShieldCheck,
  Users,
  type LucideIcon,
} from "lucide-react";
import { useT } from "@/components/lang-provider";
import { TypeIcon } from "@/components/type-icon";
import type { RequestType } from "@/lib/request-types";
import type { CustomIcon } from "@/lib/service-types";
import { cardClass, inputClass } from "@/lib/ui";

export type CatalogItem = {
  type: RequestType;
  /** Where the card leads: the form of a built-in type, or of a service type an administrator added. */
  href: string;
  /** The uploaded icon or coloured tile of a service type an administrator added; null for a built-in type. */
  icon?: CustomIcon | null;
  label: string;
  description: string;
  fulfillment: string;
};

export type CatalogGroup = {
  key: string;
  label: string;
  description: string;
  items: CatalogItem[];
};

// One icon and colour per category, shown on the category's heading.
const GROUP_STYLE: Record<string, { icon: LucideIcon; chip: string }> = {
  access: { icon: KeyRound, chip: "from-violet-400 to-purple-600 shadow-violet-500/30" },
  data: { icon: Database, chip: "from-teal-400 to-cyan-600 shadow-teal-500/30" },
  deploy: { icon: Rocket, chip: "from-orange-400 to-rose-500 shadow-orange-500/30" },
  training: { icon: GraduationCap, chip: "from-yellow-400 to-amber-600 shadow-amber-500/30" },
  cloud: { icon: Cloud, chip: "from-sky-400 to-blue-600 shadow-blue-500/30" },
  software: { icon: AppWindow, chip: "from-pink-400 to-rose-500 shadow-rose-500/30" },
  hardware: { icon: Laptop, chip: "from-indigo-400 to-blue-600 shadow-indigo-500/30" },
  workplace: { icon: Cable, chip: "from-cyan-400 to-sky-600 shadow-cyan-500/30" },
  security: { icon: ShieldCheck, chip: "from-emerald-400 to-green-600 shadow-emerald-500/30" },
  people: { icon: Users, chip: "from-lime-400 to-green-600 shadow-lime-500/30" },
  ai: { icon: BrainCircuit, chip: "from-fuchsia-400 to-violet-600 shadow-violet-500/30" },
  other: { icon: LifeBuoy, chip: "from-slate-400 to-slate-600 shadow-slate-500/25" },
};

/** The same column width everywhere, so the cards line up from one section to the next. */
const GRID = "grid grid-cols-[repeat(auto-fill,minmax(15rem,1fr))] gap-3 p-4 sm:p-5";

/** One request type: its icon, name, what it is for and the target fulfillment time. Clicking it opens the form. */
function TypeCard({ item }: { item: CatalogItem }) {
  const t = useT();
  return (
    <Link
      href={item.href}
      className="group relative flex h-full flex-col overflow-hidden rounded-xl bg-white p-3.5 ring-1 ring-slate-200 ring-inset transition duration-200 hover:-translate-y-0.5 hover:bg-emerald-50/40 hover:shadow-lift hover:ring-emerald-300 focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:outline-none"
    >
      <span
        className="absolute inset-y-0 left-0 w-1 bg-linear-to-b from-emerald-400 to-teal-500 opacity-0 transition-opacity group-hover:opacity-100"
        aria-hidden
      />
      <div className="flex items-start gap-3">
        <TypeIcon type={item.type} size="md" custom={item.icon} />
        <div className="min-w-0 flex-1">
          <h3 className="text-sm leading-tight font-semibold text-slate-900 group-hover:text-emerald-800">{item.label}</h3>
          <p className="mt-1 text-xs leading-relaxed text-slate-500">{item.description}</p>
        </div>
      </div>
      <div className="mt-auto flex items-center justify-between gap-2 pt-3">
        <span
          className="inline-flex items-center gap-1 rounded-full bg-violet-50 px-2 py-0.5 text-[11px] font-medium whitespace-nowrap text-violet-700 ring-1 ring-violet-200 ring-inset"
          title={t("เวลาส่งมอบเป้าหมาย (นับเวลาทำการ)", "ເວລາສົ່ງມອບເປົ້າໝາຍ (ນັບເວລາເຮັດວຽກ)", "Target fulfillment time (business hours)")}
        >
          <Clock className="h-3 w-3" aria-hidden />
          {t(`ส่งมอบ ≤ ${item.fulfillment}`, `ສົ່ງມອບ ≤ ${item.fulfillment}`, `Fulfillment ≤ ${item.fulfillment}`)}
        </span>
        <span className="text-xs font-medium text-emerald-700 opacity-0 transition-opacity group-hover:opacity-100">
          {t("เปิดแบบฟอร์ม →", "ເປີດແບບຟອມ →", "Open form →")}
        </span>
      </div>
    </Link>
  );
}

/**
 * Every request type people can choose from, laid out in the open: a big search box first, then the types this
 * person filed most recently (one click to file the same kind again), then one section per category with one card
 * per type. The search narrows the cards as the person types (name, description and category are matched, in the
 * browser), so nothing is hidden behind a dropdown.
 */
export function RequestCatalog({ groups, recent = [] }: { groups: CatalogGroup[]; recent?: CatalogItem[] }) {
  const t = useT();
  const [query, setQuery] = useState("");

  const total = groups.reduce((sum, group) => sum + group.items.length, 0);
  const needle = query.trim().toLowerCase();
  const visible = groups
    .map((group) => ({
      ...group,
      items: needle
        ? group.items.filter((item) => `${item.label} ${item.description} ${group.label}`.toLowerCase().includes(needle))
        : group.items,
    }))
    .filter((group) => group.items.length > 0);
  const shown = visible.reduce((sum, group) => sum + group.items.length, 0);

  return (
    <div className="space-y-4">
      <section className={`${cardClass} p-4 sm:p-5`} aria-labelledby="catalog-search-heading">
        <label id="catalog-search-heading" htmlFor="catalog-search" className="block text-sm font-semibold text-slate-900">
          {t("ค้นหาประเภทบริการ", "ຄົ້ນຫາປະເພດບໍລິການ", "Search service types")}
        </label>
        <div className="relative mt-2">
          <Search className="pointer-events-none absolute top-1/2 left-4 h-5 w-5 -translate-y-1/2 text-slate-400" aria-hidden />
          <input
            id="catalog-search"
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder={t("พิมพ์ชื่อบริการ เช่น Firewall, Backup, สิทธิ์, AWS", "ພິມຊື່ບໍລິການ ເຊັ່ນ Firewall, Backup, ສິດ, AWS", "Type a service name, e.g. firewall, backup, access, AWS")}
            className={`${inputClass} py-3! pl-12 text-base`}
            autoComplete="off"
          />
        </div>
        <p className="mt-2 text-xs text-slate-500">
          {needle
            ? t(`พบ ${shown} จาก ${total} ประเภท`, `ພົບ ${shown} ຈາກ ${total} ປະເພດ`, `${shown} of ${total} types match`)
            : t(`ทั้งหมด ${total} ประเภท ใน ${groups.length} กลุ่ม`, `ທັງໝົດ ${total} ປະເພດ ໃນ ${groups.length} ກຸ່ມ`, `${total} types in ${groups.length} groups`)}
          {" · "}
          {t("กดการ์ดเพื่อเปิดแบบฟอร์ม", "ກົດກາດເພື່ອເປີດແບບຟອມ", "Click a card to open its form")}
        </p>
      </section>

      <p className="sr-only" role="status" aria-live="polite">
        {t(`พบ ${shown} ประเภท`, `ພົບ ${shown} ປະເພດ`, `${shown} ${shown === 1 ? "type" : "types"} found`)}
      </p>

      {recent.length > 0 && !needle && (
        <section aria-labelledby="group-recent" className={`${cardClass} overflow-hidden ring-emerald-200`}>
          <header className="flex items-start gap-3 border-b border-emerald-100 bg-emerald-50/70 px-4 py-3 sm:px-5">
            <span
              className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-linear-to-br from-emerald-400 to-teal-600 text-white shadow-md shadow-emerald-500/30"
              aria-hidden
            >
              <History className="h-[18px] w-[18px]" strokeWidth={2} />
            </span>
            <div className="min-w-0 flex-1">
              <h2 id="group-recent" className="text-sm leading-snug font-semibold text-slate-900">
                {t("ที่เคยขอล่าสุด", "ທີ່ເຄີຍຂໍຫຼ້າສຸດ", "Recently requested")}
              </h2>
              <p className="mt-0.5 text-xs leading-snug text-slate-500">
                {t("ประเภทที่คุณยื่นล่าสุด กดเพื่อขอประเภทเดิมอีกครั้ง", "ປະເພດທີ່ທ່ານຍື່ນຫຼ້າສຸດ ກົດເພື່ອຂໍປະເພດເດີມອີກຄັ້ງ", "The types you filed most recently; click one to file the same kind again")}
              </p>
            </div>
          </header>
          <ul className={GRID}>
            {recent.map((item) => (
              <li key={item.href}>
                <TypeCard item={item} />
              </li>
            ))}
          </ul>
        </section>
      )}

      {visible.length === 0 ? (
        <p className={`${cardClass} px-4 py-10 text-center text-sm text-slate-500`}>
          {t(
            "ไม่พบประเภทคำขอที่ตรงกับคำค้น ลองใช้คำอื่น หรือเลือกประเภท “อื่นๆ”",
            "ບໍ່ພົບປະເພດຄຳຂໍທີ່ກົງກັບຄຳຄົ້ນຫາ ລອງໃຊ້ຄຳອື່ນ ຫຼື ເລືອກປະເພດ “ອື່ນໆ”",
            "No request types match your search. Try another word, or choose “Other”.",
          )}
        </p>
      ) : (
        <div className="space-y-4">
          {visible.map((group) => {
            const { icon: GroupIcon, chip } = GROUP_STYLE[group.key] ?? GROUP_STYLE.other;
            const count = group.items.length;
            return (
              <section key={group.key} aria-labelledby={`group-${group.key}`} className={`${cardClass} overflow-hidden`}>
                <header className="flex items-start gap-3 border-b border-slate-100 bg-slate-50/70 px-4 py-3 sm:px-5">
                  <span className={`inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-linear-to-br text-white shadow-md ${chip}`} aria-hidden>
                    <GroupIcon className="h-[18px] w-[18px]" strokeWidth={2} />
                  </span>
                  <div className="min-w-0 flex-1">
                    <h2 id={`group-${group.key}`} className="text-sm leading-snug font-semibold text-slate-900">
                      {group.label}{" "}
                      <span className="text-xs font-medium text-slate-400 tabular-nums">
                        · {t(`${count} ประเภท`, `${count} ປະເພດ`, `${count} ${count === 1 ? "type" : "types"}`)}
                      </span>
                    </h2>
                    <p className="mt-0.5 text-xs leading-snug text-slate-500">{group.description}</p>
                  </div>
                </header>
                <ul className={GRID}>
                  {group.items.map((item) => (
                    <li key={item.href}>
                      <TypeCard item={item} />
                    </li>
                  ))}
                </ul>
              </section>
            );
          })}
        </div>
      )}
    </div>
  );
}
