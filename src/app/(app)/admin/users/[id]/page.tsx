import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { deleteUser } from "@/app/actions/admin-users";
import { Badge } from "@/components/badges";
import { ConfirmActionButton } from "@/components/confirm-action-button";
import { DelegationCard } from "@/components/delegation-card";
import { TemporaryPasswordForm } from "@/components/temporary-password-form";
import { UserForm } from "@/components/user-form";
import { requireSystemManager } from "@/lib/dal";
import { db } from "@/lib/db";
import { adminEmails } from "@/lib/env";
import { getT } from "@/lib/i18n-server";
import { tempPasswordState } from "@/lib/login-rules";
import { canModifyUser, canSetPassword, isAdmin } from "@/lib/permissions";
import { listApprovers, listDelegations } from "@/lib/queries";
import { getSecurityPolicy } from "@/lib/security-policy-store";
import { cardClass } from "@/lib/ui";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getT();
  return { title: t("แก้ไขผู้ใช้", "ແກ້ໄຂຜູ້ໃຊ້", "Edit user") };
}

export default async function EditUserPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ new?: string }>;
}) {
  const actor = await requireSystemManager();
  const t = await getT();
  const { id } = await params;
  const isNew = (await searchParams).new === "1";
  const policy = await getSecurityPolicy();

  const user = await db.user.findUnique({
    where: { id },
    select: {
      id: true,
      email: true,
      name: true,
      role: true,
      department: true,
      phone: true,
      isActive: true,
      canCloseRequests: true,
      canAssignRequests: true,
      mustChangePassword: true,
      tempPasswordExpiresAt: true,
    },
  });
  if (!user) notFound();
  const passwordState = tempPasswordState(user, new Date());

  // A manager can look at an administrator account but not change it.
  const verdict = canModifyUser(actor, user, { role: user.role, isActive: user.isActive });
  const readOnly = !verdict.ok && verdict.reason === "admin-protected";
  const isSelf = actor.id === user.id;
  const showDelegation = isAdmin(actor) && user.role === "MANAGER" && user.isActive;
  const [delegations, standInCandidates] = showDelegation ? await Promise.all([listDelegations(user.id), listApprovers(user.id)]) : [[], []];

  return (
    <div className="mx-auto max-w-4xl space-y-5">
      <Link href="/admin/users" className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-500 transition hover:text-indigo-600">
        <ArrowLeft className="h-4 w-4" aria-hidden />
        {t("กลับไปรายชื่อผู้ใช้", "ກັບໄປລາຍຊື່ຜູ້ໃຊ້", "Back to users")}
      </Link>
      <h2 className="text-xl font-semibold tracking-tight text-slate-900">{user.name}</h2>

      <UserForm
        mode="edit"
        initial={{ ...user, department: user.department ?? "", phone: user.phone ?? "" }}
        canGrantAdmin={isAdmin(actor)}
        lockRoleAndStatus={isSelf}
        readOnly={readOnly}
        inAdminEmails={adminEmails().includes(user.email.toLowerCase())}
      />

      {canSetPassword(actor, user) && (
        <section className={`${cardClass} space-y-3 p-5 sm:p-6`}>
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="font-semibold text-slate-900">{t("รีเซ็ตรหัสผ่าน", "ຣີເຊັດລະຫັດຜ່ານ", "Reset password")}</h3>
            {passwordState === "active" && <Badge tone="amber">{t("ต้องเปลี่ยนรหัส", "ຕ້ອງປ່ຽນລະຫັດ", "Must change password")}</Badge>}
            {passwordState === "expired" && <Badge tone="red">{t("รหัสชั่วคราวหมดอายุ", "ລະຫັດຊົ່ວຄາວໝົດອາຍຸ", "Temporary password expired")}</Badge>}
          </div>
          {isNew && (
            <p className="rounded-xl bg-blue-50 px-3.5 py-3 text-sm text-blue-900 ring-1 ring-blue-200 ring-inset">
              {t(
                "เพิ่มผู้ใช้แล้ว บัญชีนี้ยังไม่มีรหัสผ่าน กดรีเซ็ตรหัสผ่านเพื่อสร้างรหัสชั่วคราวให้ผู้ใช้",
                "ເພີ່ມຜູ້ໃຊ້ແລ້ວ ບັນຊີນີ້ຍັງບໍ່ມີລະຫັດຜ່ານ ກົດຣີເຊັດລະຫັດຜ່ານເພື່ອສ້າງລະຫັດຊົ່ວຄາວໃຫ້ຜູ້ໃຊ້",
                "User added. This account has no password yet: reset the password to make a temporary one for them.",
              )}
            </p>
          )}
          <p className="text-sm text-slate-500">
            {t(
              "ให้ผู้ใช้เข้าสู่ระบบด้วยอีเมลและรหัสผ่านได้ ผู้ใช้ต้องตั้งรหัสของตัวเองเมื่อเข้าครั้งแรก และอุปกรณ์ที่เข้าอยู่จะถูกออกจากระบบ",
              "ໃຫ້ຜູ້ໃຊ້ເຂົ້າສູ່ລະບົບດ້ວຍອີເມວ ແລະ ລະຫັດຜ່ານໄດ້ ຜູ້ໃຊ້ຕ້ອງຕັ້ງລະຫັດຂອງຕົນເອງເມື່ອເຂົ້າຄັ້ງທຳອິດ ແລະ ອຸປະກອນທີ່ເຂົ້າຢູ່ຈະຖືກອອກຈາກລະບົບ",
              "Lets this person sign in with their email and a password. They must set their own the first time they sign in, and any device they are signed in on is signed out.",
            )}
          </p>
          <TemporaryPasswordForm userId={user.id} hours={policy.tempPasswordHours} />
        </section>
      )}

      {/* An administrator can set or cancel a stand-in for a manager, for example one who is ill and cannot do it. */}
      {isAdmin(actor) && user.role === "MANAGER" && user.isActive && (
        <DelegationCard managerId={user.id} delegations={delegations} candidates={standInCandidates} canEdit />
      )}

      {!readOnly && !isSelf && (
        <section className={`${cardClass} space-y-3 p-5 sm:p-6`}>
          <h3 className="font-semibold text-slate-900">{t("ลบผู้ใช้", "ລຶບຜູ້ໃຊ້", "Delete user")}</h3>
          <p className="text-sm text-slate-500">
            {t(
              "ลบถาวรได้เฉพาะผู้ใช้ที่ยังไม่มีประวัติการใช้งานเลย หากมีประวัติแล้ว ให้ปิดการใช้งานบัญชีด้านบนแทน",
              "ລຶບຖາວອນໄດ້ສະເພາະຜູ້ໃຊ້ທີ່ຍັງບໍ່ມີປະຫວັດການໃຊ້ງານເລີຍ ຖ້າມີປະຫວັດແລ້ວ ໃຫ້ປິດການໃຊ້ງານບັນຊີດ້ານເທິງແທນ",
              "A user can be deleted permanently only if they have no history at all. Otherwise deactivate the account above instead.",
            )}
          </p>
          <ConfirmActionButton
            action={deleteUser}
            fields={{ userId: user.id }}
            label={t("ลบผู้ใช้", "ລຶບຜູ້ໃຊ້", "Delete user")}
            pendingLabel={t("กำลังลบ...", "ກຳລັງລຶບ...", "Deleting...")}
            confirmText={t(
              `ยืนยันการลบ ${user.email} อย่างถาวร? ไม่สามารถย้อนกลับได้`,
              `ຢືນຢັນການລຶບ ${user.email} ຖາວອນບໍ? ບໍ່ສາມາດຍ້ອນກັບໄດ້`,
              `Delete ${user.email} permanently? This cannot be undone.`,
            )}
          />
        </section>
      )}
    </div>
  );
}
