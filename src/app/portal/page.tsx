import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { ArrowRight, LogOut } from "lucide-react";
import { logout } from "@/app/actions/auth";
import { LanguageSwitch } from "@/components/language-switch";
import { Logo } from "@/components/logo";
import { SystemTile } from "@/components/system-tile";
import { APP_NAME, COMPANY_NAME } from "@/lib/brand";
import { requireSignedInUser } from "@/lib/dal";
import { getI18n } from "@/lib/i18n-server";
import { SYSTEMS } from "@/lib/systems";

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getI18n();
  return { title: t("เลือกระบบ", "ເລືອກລະບົບ", "Choose a system") };
}

/**
 * The first page after sign-in: one card per system, so the person picks where to go. The service request
 * system is the only one open today; a system still being built shows its card with a "coming soon" mark.
 */
export default async function PortalPage() {
  const user = await requireSignedInUser();
  if (user.mustChangePassword) redirect("/set-password");
  const { t } = await getI18n();

  return (
    <main className="relative flex min-h-dvh flex-1 flex-col overflow-hidden bg-linear-to-br from-slate-950 via-indigo-950 to-slate-900 text-white">
      <div className="bg-grid pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]" aria-hidden />
      <div className="pointer-events-none absolute -top-24 -left-24 h-96 w-96 rounded-full bg-indigo-600/30 blur-3xl" aria-hidden />
      <div className="pointer-events-none absolute -right-24 bottom-0 h-96 w-96 rounded-full bg-violet-600/25 blur-3xl" aria-hidden />

      <header className="relative flex items-center justify-between gap-3 px-4 py-4 sm:px-8">
        <div className="flex items-center gap-3">
          <Logo size="xs" priority />
          <p className="text-sm font-semibold tracking-tight text-slate-200">{COMPANY_NAME}</p>
        </div>
        <div className="flex items-center gap-2">
          <LanguageSwitch variant="dark" />
          <form action={logout}>
            <button
              type="submit"
              className="inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm text-slate-300 transition hover:bg-white/10 hover:text-white"
            >
              <LogOut className="h-4 w-4" aria-hidden />
              <span className="hidden sm:inline">{t("ออกจากระบบ", "ອອກຈາກລະບົບ", "Sign out")}</span>
            </button>
          </form>
        </div>
      </header>

      <section className="relative mx-auto flex w-full max-w-5xl flex-1 flex-col justify-center px-4 py-10 sm:px-8">
        <p className="text-sm font-medium text-indigo-300">{t(`สวัสดี, ${user.name}`, `ສະບາຍດີ, ${user.name}`, `Hello, ${user.name}`)}</p>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
          {t("เลือกระบบที่ต้องการใช้งาน", "ເລືອກລະບົບທີ່ຕ້ອງການໃຊ້ງານ", "Choose the system you need")}
        </h1>
        <p className="mt-3 max-w-2xl text-slate-300">
          {t(
            "ระบบงาน IT ของบริษัทรวมอยู่ที่นี่ เลือกระบบแล้วจะพาไปหน้าหลักของระบบนั้น กลับมาเลือกใหม่ได้จากเมนูด้านข้าง",
            "ລະບົບງານ IT ຂອງບໍລິສັດລວມຢູ່ທີ່ນີ້ ເລືອກລະບົບແລ້ວຈະພາໄປໜ້າຫຼັກຂອງລະບົບນັ້ນ ກັບມາເລືອກໃໝ່ໄດ້ຈາກເມນູດ້ານຂ້າງ",
            "The company's IT systems start here. Pick one to go to its home page; the side menu brings you back to choose again.",
          )}
        </p>

        <ul className="mt-8 grid gap-4 sm:grid-cols-2">
          {SYSTEMS.map((system) => {
            const body = (
              <>
                <SystemTile system={system.key} label={system.tileLabel} muted={!system.available} className={system.available ? "transition-transform duration-200 group-hover:scale-[1.03]" : ""} />
                <h2 className="mt-5 text-xl font-semibold tracking-tight">{t(system.name)}</h2>
                <p className="mt-0.5 text-xs font-medium tracking-wide text-slate-400 uppercase">{system.tag}</p>
                <p className="mt-3 text-sm leading-relaxed text-slate-300">{t(system.description)}</p>
                <p className={`mt-5 inline-flex items-center gap-1.5 text-sm font-medium ${system.available ? "text-indigo-200 group-hover:text-white" : "text-slate-500"}`}>
                  {system.available ? t("กดเพื่อเข้าสู่ระบบนี้", "ກົດເພື່ອເຂົ້າສູ່ລະບົບນີ້", "Click to enter") : t("อยู่ระหว่างพัฒนา", "ກຳລັງພັດທະນາ", "In development")}
                  {system.available && <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden />}
                </p>
                {!system.available && (
                  <span className="absolute top-4 right-4 inline-flex items-center rounded-full bg-amber-400/15 px-2.5 py-1 text-xs font-medium text-amber-200 ring-1 ring-amber-400/30">
                    {t("เร็วๆ นี้", "ໄວໆ ນີ້", "Coming soon")}
                  </span>
                )}
              </>
            );
            const card = "relative flex h-full flex-col items-center rounded-3xl p-6 text-center ring-1 ring-inset sm:p-8";
            return (
              <li key={system.key}>
                {system.available ? (
                  <Link
                    href={system.href}
                    className={`${card} group bg-white/8 ring-white/15 backdrop-blur transition hover:-translate-y-0.5 hover:bg-white/12 hover:ring-indigo-300/50 focus-visible:ring-2 focus-visible:ring-indigo-300 focus-visible:outline-none`}
                  >
                    {body}
                  </Link>
                ) : (
                  <div aria-disabled="true" className={`${card} bg-white/4 ring-white/10`}>
                    {body}
                  </div>
                )}
              </li>
            );
          })}
        </ul>
      </section>

      <footer className="relative px-4 py-4 text-center text-xs text-slate-500 sm:px-8">{APP_NAME} · {COMPANY_NAME}</footer>
    </main>
  );
}
