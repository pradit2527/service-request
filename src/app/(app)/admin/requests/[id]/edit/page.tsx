import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { AdminCommentList } from "@/components/admin-comment-list";
import { AdminRequestForm } from "@/components/admin-request-form";
import { StatusBadge } from "@/components/badges";
import { requireSystemManager } from "@/lib/dal";
import { db } from "@/lib/db";
import { getI18n } from "@/lib/i18n-server";
import { formatDateTime } from "@/lib/labels";
import { canEditRequest } from "@/lib/permissions";
import { withProjectFields } from "@/lib/request-types";
import { getRequestDetail } from "@/lib/queries";
import { parseLocalized, parseStoredFields, requestTypeLabel } from "@/lib/service-types";

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getI18n();
  return { title: t("แก้ไขคำขอ", "ແກ້ໄຂຄຳຂໍ", "Edit request") };
}

/** The type-specific values as strings for the form (numbers are stored as numbers). */
function detailsForForm(details: unknown): Record<string, string> {
  const out: Record<string, string> = {};
  if (details && typeof details === "object") {
    for (const [key, value] of Object.entries(details as Record<string, unknown>)) {
      if (typeof value === "string" || typeof value === "number") out[key] = String(value);
    }
  }
  return out;
}

export default async function EditRequestPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ saved?: string }>;
}) {
  const actor = await requireSystemManager();
  const { t, lang } = await getI18n();
  const { id } = await params;
  const saved = (await searchParams).saved === "1";

  const [request, people] = await Promise.all([
    getRequestDetail(actor, id),
    db.user.findMany({ select: { id: true, name: true, department: true, role: true, isActive: true }, orderBy: { name: "asc" } }),
  ]);
  if (!request || !canEditRequest(actor, request)) notFound();

  return (
    <div className="mx-auto max-w-4xl space-y-5">
      <Link href="/admin/requests" className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-500 transition hover:text-indigo-600">
        <ArrowLeft className="h-4 w-4" aria-hidden />
        {t("กลับไปรายการคำขอ", "ກັບໄປລາຍການຄຳຂໍ", "Back to requests")}
      </Link>

      <div className="flex flex-wrap items-center gap-2">
        <span className="rounded-md bg-slate-100 px-2 py-0.5 font-mono text-xs text-slate-600">{request.requestNo}</span>
        <StatusBadge status={request.status} />
        <span className="text-sm text-slate-500">
          {t(requestTypeLabel(request))} · {request.requester.name} · {t("ยื่นเมื่อ", "ຍື່ນເມື່ອ", "submitted")} {formatDateTime(request.createdAt, lang)}
        </span>
      </div>

      <AdminRequestForm
        request={{
          id: request.id,
          requestNo: request.requestNo,
          type: request.type,
          details: detailsForForm(request.details),
          title: request.title,
          description: request.description,
          priority: request.priority,
          neededBy: request.neededBy ? request.neededBy.toISOString().slice(0, 10) : "",
          requestedForName: request.requestedForName ?? "",
          status: request.status,
          slaTier: request.slaTier,
          requesterId: request.requesterId,
          approverId: request.approverId ?? "",
          assigneeId: request.assigneeId ?? "",
        }}
        people={people}
        saved={saved}
        serviceType={
          request.serviceType
            ? { name: t(parseLocalized(request.serviceType.name, request.serviceType.key)), fields: withProjectFields(parseStoredFields(request.serviceType.fields)) }
            : null
        }
      />

      <AdminCommentList
        comments={request.comments.map((comment) => ({
          id: comment.id,
          body: comment.body,
          isInternal: comment.isInternal,
          createdAt: comment.createdAt,
          author: { name: comment.author.name, role: comment.author.role },
        }))}
      />
    </div>
  );
}
