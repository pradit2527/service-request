"use client";

import { useActionState } from "react";
import { deleteCommentByAdmin, updateCommentByAdmin } from "@/app/actions/admin-requests";
import { ConfirmActionButton } from "@/components/confirm-action-button";
import { useLang, useT } from "@/components/lang-provider";
import { formatDateTime, ROLE_LABEL, type Role } from "@/lib/labels";
import { submitWithoutReset } from "@/lib/submit-without-reset";
import { btnPrimary, btnTiny, cardClass, errorTextClass, inputClass, inputErrorClass } from "@/lib/ui";
import { Avatar } from "./avatar";

export type EditableComment = {
  id: string;
  body: string;
  isInternal: boolean;
  createdAt: Date;
  author: { name: string; role: Role };
};

function CommentEditor({ comment }: { comment: EditableComment }) {
  const t = useT();
  const lang = useLang();
  const [state, action, pending] = useActionState(updateCommentByAdmin, undefined);
  const error = state?.fieldErrors?.body ?? state?.error;

  return (
    <li className="space-y-3 px-4 py-4 sm:px-5">
      <div className="flex flex-wrap items-center gap-2 text-sm">
        <Avatar name={comment.author.name} size="sm" />
        <span className="font-medium text-slate-900">{comment.author.name}</span>
        <span className="text-xs text-slate-500">{t(ROLE_LABEL[comment.author.role])}</span>
        <span className="text-xs text-slate-400">{formatDateTime(comment.createdAt, lang)}</span>
        {comment.isInternal && (
          <span className="inline-flex items-center rounded-full bg-amber-50 px-2 py-0.5 text-xs font-medium text-amber-700 ring-1 ring-amber-200 ring-inset">
            {t("บันทึกภายใน", "ບັນທຶກພາຍໃນ", "Internal note")}
          </span>
        )}
      </div>
      <form onSubmit={submitWithoutReset(action)} className="space-y-2" noValidate>
        <input type="hidden" name="commentId" value={comment.id} />
        <label htmlFor={`body-${comment.id}`} className="sr-only">
          {t("ข้อความ", "ຂໍ້ຄວາມ", "Message")}
        </label>
        <textarea id={`body-${comment.id}`} name="body" defaultValue={comment.body} rows={3} maxLength={2000} className={`${inputClass} ${error ? inputErrorClass : ""}`} />
        {error && <p className={errorTextClass}>{error}</p>}
        <div className="flex flex-wrap items-center gap-3">
          <label className="inline-flex items-center gap-2 text-sm text-slate-700">
            <input type="checkbox" name="isInternal" defaultChecked={comment.isInternal} className="h-4 w-4 rounded border-slate-300 text-indigo-600" />
            {t("บันทึกภายใน (ผู้ขอไม่เห็น)", "ບັນທຶກພາຍໃນ (ຜູ້ຂໍບໍ່ເຫັນ)", "Internal note (hidden from the requester)")}
          </label>
          <button type="submit" disabled={pending} className={`${btnPrimary} ${btnTiny}`}>
            {pending ? t("กำลังบันทึก...", "ກຳລັງບັນທຶກ...", "Saving...") : t("บันทึกข้อความ", "ບັນທຶກຂໍ້ຄວາມ", "Save message")}
          </button>
          {state?.ok && <span className="text-xs font-medium text-emerald-700">{t("บันทึกแล้ว", "ບັນທຶກແລ້ວ", "Saved")}</span>}
        </div>
      </form>
      <ConfirmActionButton
        action={deleteCommentByAdmin}
        fields={{ commentId: comment.id }}
        label={t("ลบข้อความ", "ລຶບຂໍ້ຄວາມ", "Delete message")}
        pendingLabel={t("กำลังลบ...", "ກຳລັງລຶບ...", "Deleting...")}
        confirmText={t("ลบข้อความนี้ถาวร? กู้คืนไม่ได้", "ລຶບຂໍ້ຄວາມນີ້ຖາວອນບໍ? ກູ້ຄືນບໍ່ໄດ້", "Delete this message for good? It cannot be restored.")}
        compact
      />
    </li>
  );
}

/** Every message on a request, each editable in place or deletable, for the full editor of system management. */
export function AdminCommentList({ comments }: { comments: EditableComment[] }) {
  const t = useT();

  return (
    <section className={`${cardClass} overflow-hidden`}>
      <header className="border-b border-slate-100 bg-slate-50/70 px-4 py-3 sm:px-5">
        <h3 className="font-semibold text-slate-900">
          {t("ข้อความในคำขอ", "ຂໍ້ຄວາມໃນຄຳຂໍ", "Messages on this request")}{" "}
          <span className="text-xs font-medium text-slate-400 tabular-nums">· {comments.length}</span>
        </h3>
        <p className="mt-0.5 text-xs text-slate-500">
          {t("แก้ไขหรือลบข้อความได้ทุกข้อความ การเปลี่ยนแปลงถูกบันทึกลงประวัติของคำขอ", "ແກ້ໄຂ ຫຼື ລຶບຂໍ້ຄວາມໄດ້ທຸກຂໍ້ຄວາມ ການປ່ຽນແປງຖືກບັນທຶກລົງປະຫວັດຂອງຄຳຂໍ", "Any message can be edited or deleted. The change is written to the request's history.")}
        </p>
      </header>
      {comments.length === 0 ? (
        <p className="px-4 py-6 text-center text-sm text-slate-500">{t("ยังไม่มีข้อความ", "ຍັງບໍ່ມີຂໍ້ຄວາມ", "No messages yet")}</p>
      ) : (
        <ul className="divide-y divide-slate-100">
          {comments.map((comment) => (
            <CommentEditor key={comment.id} comment={comment} />
          ))}
        </ul>
      )}
    </section>
  );
}
