import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { SecurityPolicyForm } from "@/components/security-policy-form";
import { requireSystemManager } from "@/lib/dal";
import { db } from "@/lib/db";
import { getT } from "@/lib/i18n-server";
import { isAdmin } from "@/lib/permissions";
import { getSecurityPolicy } from "@/lib/security-policy-store";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getT();
  return { title: t("นโยบายความปลอดภัย", "ນະໂຍບາຍຄວາມປອດໄພ", "Security policy") };
}

// For administrators only: a manager who opens the address is sent back to the user list.
export default async function SecurityPolicyPage() {
  const user = await requireSystemManager();
  if (!isAdmin(user)) redirect("/admin/users");

  const [policy, lockedNow] = await Promise.all([getSecurityPolicy(), db.user.count({ where: { lockedUntil: { gt: new Date() } } })]);

  return (
    <div className="mx-auto max-w-4xl">
      <SecurityPolicyForm policy={policy} lockedNow={lockedNow} />
    </div>
  );
}
