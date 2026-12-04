import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { ServiceTypeForm } from "@/components/service-type-form";
import { requireSystemManager } from "@/lib/dal";
import { getI18n } from "@/lib/i18n-server";
import { isAdmin } from "@/lib/permissions";

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getI18n();
  return { title: t("เพิ่มประเภทบริการ", "ເພີ່ມປະເພດບໍລິການ", "Add service type") };
}

export default async function NewServiceTypePage() {
  const actor = await requireSystemManager();
  if (!isAdmin(actor)) redirect("/admin/users");
  const { t } = await getI18n();

  return (
    <div className="mx-auto max-w-5xl space-y-5">
      <Link href="/admin/service-types" className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-500 transition hover:text-indigo-600">
        <ArrowLeft className="h-4 w-4" aria-hidden />
        {t("กลับไปประเภทบริการ", "ກັບໄປປະເພດບໍລິການ", "Back to service types")}
      </Link>
      <h2 className="text-xl font-semibold tracking-tight text-slate-900">{t("เพิ่มประเภทบริการ", "ເພີ່ມປະເພດບໍລິການ", "Add service type")}</h2>
      <ServiceTypeForm
        initial={{
          id: "",
          key: "",
          categoryKey: "other",
          name: { th: "", lo: "", en: "" },
          description: { th: "", lo: "", en: "" },
          slaTier: "PROVISIONING",
          color: "indigo",
          sortOrder: 0,
          isActive: true,
          fields: [],
          iconUrl: null,
        }}
      />
    </div>
  );
}
