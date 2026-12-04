import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { KeyRound } from "lucide-react";
import { ForcedPasswordForm } from "@/components/forced-password-form";
import { LanguageSwitch } from "@/components/language-switch";
import { Logo } from "@/components/logo";
import { APP_NAME } from "@/lib/brand";
import { requireSignedInUser } from "@/lib/dal";
import { getT } from "@/lib/i18n-server";
import { cardClass } from "@/lib/ui";
import { AFTER_LOGIN } from "@/lib/safe-next";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getT();
  return { title: t("ตั้งรหัสผ่านใหม่", "ຕັ້ງລະຫັດຜ່ານໃໝ່", "Set a new password") };
}

/**
 * Where someone lands after signing in with a temporary password (ATECH Auth W-11 step 4). Outside the app's own
 * layout on purpose: no menu, nothing to go back to and nothing to skip. They set their own password or sign out.
 */
export default async function SetPasswordPage() {
  const user = await requireSignedInUser();
  if (!user.mustChangePassword) redirect(AFTER_LOGIN);
  const t = await getT();

  return (
    <div className="flex min-h-dvh flex-col items-center justify-center bg-slate-50 px-4 py-10">
      <div className="mb-6 flex items-center gap-3">
        <Logo size="xs" />
        <span className="text-sm font-semibold text-slate-900">{APP_NAME}</span>
      </div>
      <main className={`${cardClass} w-full max-w-md space-y-5 p-6 sm:p-8`}>
        <div>
          <span className="flex h-11 w-11 items-center justify-center rounded-full bg-indigo-100 text-indigo-700">
            <KeyRound className="h-5 w-5" aria-hidden />
          </span>
          <h1 className="mt-3 text-xl font-semibold tracking-tight text-slate-900">{t("ตั้งรหัสผ่านใหม่", "ຕັ້ງລະຫັດຜ່ານໃໝ່", "Set a new password")}</h1>
          <p className="mt-1 text-sm text-slate-600">
            {t(
              `${user.name} คุณเข้าด้วยรหัสผ่านชั่วคราวจากผู้ดูแลระบบ ต้องตั้งรหัสผ่านของตัวเองก่อนใช้งานระบบ เมื่อตั้งแล้วอุปกรณ์อื่นทั้งหมดจะถูกออกจากระบบ`,
              `${user.name} ທ່ານເຂົ້າດ້ວຍລະຫັດຜ່ານຊົ່ວຄາວຈາກຜູ້ດູແລລະບົບ ຕ້ອງຕັ້ງລະຫັດຜ່ານຂອງຕົນເອງກ່ອນໃຊ້ງານລະບົບ ຕັ້ງແລ້ວ ອອກຈາກອຸປະກອນອື່ນທັງໝົດ`,
              `${user.name}, you signed in with a temporary password from an administrator. Set your own before using the system. Every other device is signed out when you do.`,
            )}
          </p>
        </div>
        <ForcedPasswordForm />
      </main>
      <div className="mt-6">
        <LanguageSwitch variant="light" />
      </div>
    </div>
  );
}
