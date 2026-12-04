import type { Metadata } from "next";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { ServiceTypeForm } from "@/components/service-type-form";
import { requireSystemManager } from "@/lib/dal";
import { db } from "@/lib/db";
import { getI18n } from "@/lib/i18n-server";
import { isAdmin } from "@/lib/permissions";
import { isServiceTypeColor, parseLocalized, parseStoredFields, serviceTypeIconUrl } from "@/lib/service-types";

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getI18n();
  return { title: t("แก้ไขประเภทบริการ", "ແກ້ໄຂປະເພດບໍລິການ", "Edit service type") };
}

export default async function EditServiceTypePage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ saved?: string }>;
}) {
  const actor = await requireSystemManager();
  if (!isAdmin(actor)) redirect("/admin/users");
  const { t } = await getI18n();
  const { id } = await params;
  const saved = (await searchParams).saved === "1";

  const type = await db.serviceType.findUnique({
    where: { id },
    select: {
      id: true,
      key: true,
      categoryKey: true,
      name: true,
      description: true,
      slaTier: true,
      color: true,
      sortOrder: true,
      isActive: true,
      fields: true,
      iconType: true,
      updatedAt: true,
      _count: { select: { requests: true } },
    },
  });
  if (!type) notFound();

  return (
    <div className="mx-auto max-w-5xl space-y-5">
      <Link href="/admin/service-types" className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-500 transition hover:text-indigo-600">
        <ArrowLeft className="h-4 w-4" aria-hidden />
        {t("กลับไปประเภทบริการ", "ກັບໄປປະເພດບໍລິການ", "Back to service types")}
      </Link>
      <div>
        <h2 className="text-xl font-semibold tracking-tight text-slate-900">{t(parseLocalized(type.name, type.key))}</h2>
        <p className="text-sm text-slate-500">
          <Link href={`/requests/new?service=${type.key}`} className="text-indigo-600 hover:underline">
            /requests/new?service={type.key}
          </Link>
          {" · "}
          {t(`ใช้ใน ${type._count.requests} คำขอ`, `ໃຊ້ໃນ ${type._count.requests} ຄຳຂໍ`, `used by ${type._count.requests} ${type._count.requests === 1 ? "request" : "requests"}`)}
        </p>
      </div>
      <ServiceTypeForm
        initial={{
          id: type.id,
          key: type.key,
          categoryKey: type.categoryKey,
          name: parseLocalized(type.name, type.key),
          description: parseLocalized(type.description),
          slaTier: type.slaTier,
          color: isServiceTypeColor(type.color) ? type.color : "indigo",
          sortOrder: type.sortOrder,
          isActive: type.isActive,
          fields: parseStoredFields(type.fields),
          iconUrl: serviceTypeIconUrl(type),
        }}
        saved={saved}
      />
    </div>
  );
}
