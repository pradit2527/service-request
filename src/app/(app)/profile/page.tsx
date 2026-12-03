import type { Metadata } from "next";
import { KeyRound } from "lucide-react";
import { Avatar } from "@/components/avatar";
import { Badge } from "@/components/badges";
import { ChangePasswordForm } from "@/components/change-password-form";
import { ProfileForm } from "@/components/profile-form";
import { SignOutOthersButton } from "@/components/sign-out-others-button";
import { requireSignedInUser } from "@/lib/dal";
import { db } from "@/lib/db";
import { getI18n, getT } from "@/lib/i18n-server";
import { ROLE_LABEL, formatDateTime } from "@/lib/labels";
import { deviceLabel } from "@/lib/session-rules";
import { cardClass } from "@/lib/ui";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getT();
  return { title: t("ข้อมูลส่วนตัว", "ຂໍ້ມູນສ່ວນຕົວ", "Profile") };
}

export default async function ProfilePage() {
  // Not requireUser(): this is where someone with a temporary password comes to replace it.
  const user = await requireSignedInUser();
  const t = await getT();
  const { lang } = await getI18n();
  const [passwordCount, devices] = await Promise.all([
    db.user.count({ where: { id: user.id, passwordHash: { not: null } } }),
    db.authSession.findMany({
      where: { userId: user.id, revokedAt: null, expiresAt: { gt: new Date() } },
      orderBy: { lastSeenAt: "desc" },
      take: 20,
      select: { id: true, userAgent: true, ip: true, lastSeenAt: true },
    }),
  ]);
  const hasPassword = passwordCount > 0;
  const otherDevices = devices.filter((device) => device.id !== user.sessionId).length;

  return (
    <div className="mx-auto max-w-6xl space-y-5">
      <h1 className="text-2xl font-semibold tracking-tight text-slate-900">{t("ข้อมูลส่วนตัว", "ຂໍ້ມູນສ່ວນຕົວ", "Profile")}</h1>

      {user.mustChangePassword && (
        <p role="alert" className="flex gap-2.5 rounded-2xl bg-amber-50 px-4 py-3 text-sm text-amber-800 ring-1 ring-amber-200 ring-inset">
          <KeyRound className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
          {t(
            "คุณกำลังใช้รหัสผ่านชั่วคราว กรุณาตั้งรหัสผ่านของตัวเองด้านล่างก่อนใช้งานส่วนอื่น",
            "ທ່ານກຳລັງໃຊ້ລະຫັດຜ່ານຊົ່ວຄາວ ກະລຸນາຕັ້ງລະຫັດຜ່ານຂອງຕົນເອງດ້ານລຸ່ມກ່ອນໃຊ້ງານສ່ວນອື່ນ",
            "You are using a temporary password. Please choose your own below before using anything else.",
          )}
        </p>
      )}

      <div className="grid gap-5 lg:grid-cols-[20rem_minmax(0,1fr)] lg:items-start">
        <section className={`${cardClass} p-6`}>
          <div className="flex items-center gap-4">
            <Avatar name={user.name} size="lg" />
            <div className="min-w-0">
              <p className="truncate text-lg font-semibold text-slate-900">{user.name}</p>
              <div className="mt-1.5">
                <Badge tone="indigo">{t(ROLE_LABEL[user.role])}</Badge>
              </div>
            </div>
          </div>

          <dl className="mt-5 space-y-3 border-t border-slate-100 pt-5 text-sm">
            <div>
              <dt className="text-xs text-slate-500">{t("อีเมล", "ອີເມວ", "Email")}</dt>
              <dd className="mt-0.5 break-all text-slate-800">{user.email}</dd>
            </div>
            <div>
              <dt className="text-xs text-slate-500">{t("สิทธิ์", "ສິດ", "Role")}</dt>
              <dd className="mt-0.5 text-slate-800">{t(ROLE_LABEL[user.role])}</dd>
            </div>
          </dl>

          <p className="mt-5 border-t border-slate-100 pt-4 text-xs leading-relaxed text-slate-500">
            {t(
              "ชื่อและอีเมลมาจากบัญชี Google Workspace จึงแก้ไขที่นี่ไม่ได้",
              "ຊື່ ແລະ ອີເມວມາຈາກບັນຊີ Google Workspace ຈຶ່ງບໍ່ສາມາດແກ້ໄຂຢູ່ບ່ອນນີ້ໄດ້",
              "Your name and email come from your Google Workspace account, so they can't be edited here.",
            )}
          </p>
        </section>

        <div className="min-w-0 space-y-5">
          <section className={`${cardClass} p-6`}>
            <h2 className="text-base font-semibold text-slate-900">{t("ข้อมูลติดต่อ", "ຂໍ້ມູນຕິດຕໍ່", "Contact details")}</h2>
            <p className="mt-1 mb-5 text-sm text-slate-500">
              {t(
                "แสดงในคำขอที่คุณยื่น เพื่อให้ทีม IT ติดต่อกลับได้",
                "ສະແດງໃນຄຳຂໍທີ່ທ່ານຍື່ນ ເພື່ອໃຫ້ທີມ IT ຕິດຕໍ່ກັບໄດ້",
                "Shown on the requests you submit, so the IT team can reach you",
              )}
            </p>
            <ProfileForm department={user.department ?? ""} phone={user.phone ?? ""} />
          </section>

          <section className={`${cardClass} p-6`}>
            <h2 className="text-base font-semibold text-slate-900">{t("รหัสผ่าน", "ລະຫັດຜ່ານ", "Password")}</h2>
            <p className="mt-1 mb-5 text-sm text-slate-500">
              {hasPassword
                ? t(
                    "ใช้เข้าสู่ระบบด้วยอีเมลและรหัสผ่าน ตอนเปลี่ยน ระบบจะถามว่าจะออกจากระบบอุปกรณ์อื่นหรือไม่",
                    "ໃຊ້ເຂົ້າສູ່ລະບົບດ້ວຍອີເມວ ແລະ ລະຫັດຜ່ານ ຕອນປ່ຽນ ລະບົບຈະຖາມວ່າຈະອອກລະບົບອຸປະກອນອື່ນ ຫຼື ບໍ່",
                    "Used to sign in with your email and password. When you change it, you choose whether your other devices are signed out.",
                  )
                : t(
                    "คุณยังไม่มีรหัสผ่าน (เข้าด้วย Google อยู่) ตั้งรหัสผ่านเพื่อเข้าด้วยอีเมลได้ด้วย",
                    "ທ່ານຍັງບໍ່ມີລະຫັດຜ່ານ (ເຂົ້າດ້ວຍ Google ຢູ່) ຕັ້ງລະຫັດຜ່ານເພື່ອເຂົ້າດ້ວຍອີເມວໄດ້ນຳ",
                    "You don't have a password yet (you sign in with Google). Set one to also sign in with your email.",
                  )}
            </p>
            <ChangePasswordForm hasPassword={hasPassword} />
          </section>

          <section className={`${cardClass} p-6`}>
            <h2 className="text-base font-semibold text-slate-900">{t("อุปกรณ์ที่เข้าสู่ระบบ", "ອຸປະກອນທີ່ເຂົ້າສູ່ລະບົບ", "Signed-in devices")}</h2>
            <p className="mt-1 mb-4 text-sm text-slate-500">
              {t(
                "ทุกเบราว์เซอร์ที่ยังเข้าบัญชีนี้อยู่ ถ้าเห็นอุปกรณ์ที่ไม่รู้จัก ให้ออกจากระบบทุกอุปกรณ์อื่นแล้วเปลี่ยนรหัสผ่าน",
                "ທຸກ browser ທີ່ຍັງເຂົ້າບັນຊີນີ້ຢູ່ ຖ້າເຫັນອຸປະກອນທີ່ບໍ່ຮູ້ຈັກ ໃຫ້ອອກທຸກອຸປະກອນອື່ນ ແລ້ວປ່ຽນລະຫັດຜ່ານ",
                "Every browser still signed in to this account. If you see one you do not know, sign out the others and change your password.",
              )}
            </p>
            {devices.length === 0 ? (
              <p className="mb-4 text-sm text-slate-500">
                {t(
                  "การเข้าสู่ระบบครั้งนี้เกิดก่อนที่ระบบจะเก็บรายการอุปกรณ์ จะแสดงเมื่อเข้าสู่ระบบครั้งถัดไป",
                  "ການເຂົ້າສູ່ລະບົບຄັ້ງນີ້ເກີດກ່ອນທີ່ລະບົບຈະເກັບລາຍການອຸປະກອນ ຈະສະແດງເມື່ອເຂົ້າສູ່ລະບົບຄັ້ງຕໍ່ໄປ",
                  "This sign-in is from before devices were listed. It will appear after you next sign in.",
                )}
              </p>
            ) : (
              <ul className="mb-4 divide-y divide-slate-100 rounded-xl ring-1 ring-slate-200 ring-inset">
                {devices.map((device) => (
                  <li key={device.id} className="flex flex-wrap items-center justify-between gap-2 px-4 py-3 text-sm">
                    <div className="min-w-0">
                      <p className="font-medium text-slate-900">{deviceLabel(device.userAgent)}</p>
                      <p className="text-xs text-slate-500">
                        {device.ip ? `${device.ip} · ` : ""}
                        {t("ใช้งานล่าสุด", "ໃຊ້ງານຫຼ້າສຸດ", "Last active")} {formatDateTime(device.lastSeenAt, lang)}
                      </p>
                    </div>
                    {device.id === user.sessionId && <Badge tone="green">{t("อุปกรณ์นี้", "ອຸປະກອນນີ້", "This device")}</Badge>}
                  </li>
                ))}
              </ul>
            )}
            <SignOutOthersButton others={otherDevices} />
          </section>
        </div>
      </div>
    </div>
  );
}
