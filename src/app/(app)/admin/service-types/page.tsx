import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { Plus } from "lucide-react";
import { deleteServiceType, setServiceTypeActive } from "@/app/actions/service-types";
import { Badge } from "@/components/badges";
import { ConfirmActionButton } from "@/components/confirm-action-button";
import { TypeIcon } from "@/components/type-icon";
import { requireSystemManager } from "@/lib/dal";
import { getI18n } from "@/lib/i18n-server";
import { formatNumber } from "@/lib/labels";
import { isAdmin } from "@/lib/permissions";
import { REQUEST_CATEGORIES, REQUEST_TYPE_DEFS } from "@/lib/request-types";
import { listServiceTypesForAdmin } from "@/lib/queries";
import { customIcon, parseLocalized, parseStoredFields } from "@/lib/service-types";
import { SLA_TIER_DEF } from "@/lib/sla";
import { btnPrimary, btnSecondary, cardClass } from "@/lib/ui";

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getI18n();
  return { title: t("ประเภทบริการ", "ປະເພດບໍລິການ", "Service types") };
}

/**
 * The catalogue of the new-request page: the service types administrators added, grouped as the page groups them,
 * with the built-in types of each group listed for reference. Each custom type can be edited, hidden or deleted.
 */
export default async function AdminServiceTypesPage() {
  const actor = await requireSystemManager();
  if (!isAdmin(actor)) redirect("/admin/users");
  const { t, lang } = await getI18n();
  const types = await listServiceTypesForAdmin();
  const total = types.length;

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-sm text-slate-500">
            {t(`ประเภทที่สร้างเอง ${formatNumber(total, lang)} ประเภท`, `ປະເພດທີ່ສ້າງເອງ ${formatNumber(total, lang)} ປະເພດ`, `${formatNumber(total, lang)} custom ${total === 1 ? "type" : "types"}`)}
            {" · "}
            {t("ประเภทมาตรฐานที่มากับระบบแก้ไขได้ในโค้ดเท่านั้น", "ປະເພດມາດຕະຖານທີ່ມາກັບລະບົບແກ້ໄຂໄດ້ໃນໂຄດເທົ່ານັ້ນ", "The built-in types can only be changed in the code")}
          </p>
        </div>
        <Link href="/admin/service-types/new" className={btnPrimary}>
          <Plus className="h-4 w-4" strokeWidth={2.5} aria-hidden />
          {t("เพิ่มประเภทบริการ", "ເພີ່ມປະເພດບໍລິການ", "Add service type")}
        </Link>
      </div>

      {REQUEST_CATEGORIES.map((category) => {
        const own = types.filter((type) => type.categoryKey === category.key);
        const retired = "retired" in category && category.retired;
        return (
          <section key={category.key} className={`${cardClass} overflow-hidden`}>
            <header className="flex flex-wrap items-center gap-2 border-b border-slate-100 bg-slate-50/70 px-4 py-3 sm:px-5">
              <h2 className="text-sm font-semibold text-slate-900">{t(category.label)}</h2>
              {retired && <Badge tone="amber">{t("กลุ่มนี้ปิดรับแล้ว", "ກຸ່ມນີ້ປິດຮັບແລ້ວ", "Group retired")}</Badge>}
              <span className="text-xs text-slate-400">
                {t(`มาตรฐาน ${category.types.length} · สร้างเอง ${own.length}`, `ມາດຕະຖານ ${category.types.length} · ສ້າງເອງ ${own.length}`, `${category.types.length} built-in · ${own.length} custom`)}
              </span>
            </header>
            <ul className="divide-y divide-slate-100">
              {category.types.map((type) => (
                <li key={type} className="flex items-center gap-3 px-4 py-2.5 text-sm text-slate-500 sm:px-5">
                  <TypeIcon type={type} size="sm" />
                  <span className="min-w-0 flex-1 truncate">{t(REQUEST_TYPE_DEFS[type].label)}</span>
                  <span className="text-xs text-slate-400">{t("มาตรฐาน", "ມາດຕະຖານ", "Built-in")}</span>
                </li>
              ))}
              {own.map((type) => {
                const fields = parseStoredFields(type.fields);
                return (
                  <li key={type.id} className="flex flex-wrap items-center gap-x-4 gap-y-2 px-4 py-3 sm:px-5">
                    <div className="flex min-w-0 flex-1 basis-64 items-center gap-3">
                      <TypeIcon type="OTHER" custom={customIcon(type, lang)} />
                      <div className="min-w-0">
                        <p className="truncate font-medium text-slate-900">
                          {t(parseLocalized(type.name, type.key))}
                          <span className="ml-2 font-mono text-xs font-normal text-slate-400">{type.key}</span>
                        </p>
                        <p className="truncate text-xs text-slate-500">{t(parseLocalized(type.description))}</p>
                        <p className="text-xs text-slate-400">
                          {SLA_TIER_DEF[type.slaTier].label} · {t(`${fields.length} ช่อง`, `${fields.length} ຊ່ອງ`, `${fields.length} ${fields.length === 1 ? "field" : "fields"}`)} ·{" "}
                          {t(`ใช้ใน ${formatNumber(type._count.requests, lang)} คำขอ`, `ໃຊ້ໃນ ${formatNumber(type._count.requests, lang)} ຄຳຂໍ`, `used by ${formatNumber(type._count.requests, lang)} ${type._count.requests === 1 ? "request" : "requests"}`)}
                        </p>
                      </div>
                    </div>
                    <div className="flex flex-wrap items-center gap-2">
                      {type.isActive ? <Badge tone="green">{t("แสดงอยู่", "ສະແດງຢູ່", "Shown")}</Badge> : <Badge tone="amber">{t("ซ่อนอยู่", "ເຊື່ອງຢູ່", "Hidden")}</Badge>}
                      <Link href={`/admin/service-types/${type.id}`} className={btnSecondary}>
                        {t("แก้ไข", "ແກ້ໄຂ", "Edit")}
                      </Link>
                      <ConfirmActionButton
                        action={setServiceTypeActive}
                        fields={{ id: type.id, isActive: type.isActive ? "off" : "on" }}
                        label={type.isActive ? t("ซ่อน", "ເຊື່ອງ", "Hide") : t("แสดง", "ສະແດງ", "Show")}
                        pendingLabel={t("กำลังบันทึก...", "ກຳລັງບັນທຶກ...", "Saving...")}
                        variant="secondary"
                      />
                      {type._count.requests === 0 && (
                        <ConfirmActionButton
                          action={deleteServiceType}
                          fields={{ id: type.id }}
                          label={t("ลบ", "ລຶບ", "Delete")}
                          pendingLabel={t("กำลังลบ...", "ກຳລັງລຶບ...", "Deleting...")}
                          confirmText={t(`ลบประเภทบริการ ${type.key} ถาวร?`, `ລຶບປະເພດບໍລິການ ${type.key} ຖາວອນບໍ?`, `Delete the service type ${type.key} for good?`)}
                        />
                      )}
                    </div>
                  </li>
                );
              })}
            </ul>
          </section>
        );
      })}
    </div>
  );
}
