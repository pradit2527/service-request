import { redirect } from "next/navigation";
import { AppShell, type NavItem } from "@/components/app-shell";
import { requireSignedInUser } from "@/lib/dal";
import { getI18n } from "@/lib/i18n-server";
import { DEPARTMENT_HEAD_LABEL, ROLE_LABEL } from "@/lib/labels";
import { notificationText } from "@/lib/notifications";
import { listNotifications } from "@/lib/notify";
import { canManageSystem, isManager, isStaff } from "@/lib/permissions";
import { countMyTasks, countPendingApprovals } from "@/lib/queries";
import { getSecurityPolicy } from "@/lib/security-policy-store";

export default async function AppLayout({ children }: { children: React.ReactNode }) {
  const user = await requireSignedInUser();
  // Someone with a temporary password sees nothing of the app, menu included, until they have set their own.
  if (user.mustChangePassword) redirect("/set-password");
  const { t, lang } = await getI18n();
  const [pendingApprovals, myTasks, policy, activity] = await Promise.all([
    isManager(user) ? countPendingApprovals(user) : 0,
    isStaff(user) ? countMyTasks(user.id) : 0,
    getSecurityPolicy(),
    listNotifications(user.id),
  ]);

  const items: NavItem[] = [
    { href: "/", label: t("ภาพรวม", "ພາບລວມ", "Overview"), icon: "dashboard" },
    {
      href: "/requests",
      label: isStaff(user) ? t("คำขอทั้งหมด", "ຄຳຂໍທັງໝົດ", "All requests") : t("คำขอของฉัน", "ຄຳຂໍຂອງຂ້ອຍ", "My requests"),
      icon: "requests",
    },
  ];
  if (isStaff(user)) items.push({ href: "/my-tasks", label: t("งานของฉัน", "ວຽກຂອງຂ້ອຍ", "My tasks"), icon: "tasks", badge: myTasks });
  if (isManager(user)) {
    items.push({ href: "/approvals", label: t("รออนุมัติ", "ລໍຖ້າອະນຸມັດ", "Approvals"), icon: "approvals", badge: pendingApprovals });
  }
  // The request workflow from filing to completion: for everyone, below their own tasks and approvals.
  items.push({ href: "/workflow", label: "Workflow", icon: "workflow" });
  if (canManageSystem(user)) {
    items.push({ href: "/admin", label: t("จัดการระบบ", "ຈັດການລະບົບ", "System management"), icon: "settings" });
    items.push({ href: "/reports", label: t("รายงาน", "ລາຍງານ", "Reports"), icon: "reports" });
  }

  return (
    <AppShell
      user={{
        name: user.name,
        email: user.email,
        roleLabel: user.canAssign ? `${t(ROLE_LABEL[user.role])} · ${t(DEPARTMENT_HEAD_LABEL)}` : t(ROLE_LABEL[user.role]),
      }}
      items={items}
      security={{
        idleMinutes: policy.idleMinutes,
        unread: activity.unread,
        notifications: activity.items.map((item) => ({ id: item.id, text: notificationText(item, lang), unread: item.readAt === null })),
      }}
    >
      {children}
    </AppShell>
  );
}
