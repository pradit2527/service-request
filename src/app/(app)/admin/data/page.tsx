import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { purgeEndedSessions, purgeReadNotifications, revokeSessionByAdmin } from "@/app/actions/admin-data";
import { Avatar } from "@/components/avatar";
import { Badge } from "@/components/badges";
import { ConfirmActionButton } from "@/components/confirm-action-button";
import { CounterForm } from "@/components/counter-form";
import { PURGE_AFTER_DAYS } from "@/lib/admin-rules";
import { requireSystemManager } from "@/lib/dal";
import { db } from "@/lib/db";
import { getI18n } from "@/lib/i18n-server";
import { formatDateTime, formatNumber } from "@/lib/labels";
import { isAdmin } from "@/lib/permissions";
import { deviceLabel } from "@/lib/session-rules";
import { cardClass } from "@/lib/ui";

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getI18n();
  return { title: t("ข้อมูลระบบ", "ຂໍ້ມູນລະບົບ", "System data") };
}

const MAX_SESSIONS = 200;

/**
 * The records no other screen reaches: who is signed in on which device (each can be signed out), the running
 * numbers behind request numbers, and housekeeping for the tables that only grow.
 */
export default async function AdminDataPage() {
  const actor = await requireSystemManager();
  if (!isAdmin(actor)) redirect("/admin/users");
  const { t, lang } = await getI18n();
  const now = new Date();
  const cutoff = new Date(now.getTime() - PURGE_AFTER_DAYS * 86_400_000);

  const [sessions, liveSessionCount, counters, endedSessions, notifications, unreadNotifications, oldReadNotifications] = await Promise.all([
    db.authSession.findMany({
      where: { revokedAt: null, expiresAt: { gt: now } },
      select: { id: true, userId: true, createdAt: true, lastSeenAt: true, expiresAt: true, userAgent: true, ip: true, user: { select: { name: true, email: true } } },
      orderBy: { lastSeenAt: "desc" },
      take: MAX_SESSIONS,
    }),
    db.authSession.count({ where: { revokedAt: null, expiresAt: { gt: now } } }),
    db.counter.findMany({ orderBy: { key: "desc" } }),
    db.authSession.count({ where: { OR: [{ revokedAt: { lt: cutoff } }, { expiresAt: { lt: cutoff } }] } }),
    db.notification.count(),
    db.notification.count({ where: { readAt: null } }),
    db.notification.count({ where: { readAt: { lt: cutoff } } }),
  ]);

  return (
    <div className="space-y-5">
      {/* Running numbers */}
      <section className={`${cardClass} overflow-hidden`}>
        <header className="border-b border-slate-100 bg-slate-50/70 px-4 py-3 sm:px-5">
          <h2 className="font-semibold text-slate-900">{t("ตัวนับเลขที่คำขอ", "ຕົວນັບເລກທີ່ຄຳຂໍ", "Request number counters")}</h2>
          <p className="mt-0.5 text-xs text-slate-500">
            {t(
              "เลขที่คำขอถัดไปของแต่ละปีคือค่าตัวนับ + 1 ปรับขึ้นได้ (เช่น หลังนำเข้าคำขอเก่า) แต่ลดลงไม่ได้ เพราะเลขที่จะซ้ำ",
              "ເລກທີ່ຄຳຂໍຖັດໄປຂອງແຕ່ລະປີຄືຄ່າຕົວນັບ + 1 ປັບຂຶ້ນໄດ້ (ເຊັ່ນ ຫຼັງນຳເຂົ້າຄຳຂໍເກົ່າ) ແຕ່ຫຼຸດລົງບໍ່ໄດ້ ເພາະເລກທີ່ຈະຊ້ຳ",
              "The next request number of each year is the counter + 1. It can be raised (after importing old requests, say) but never lowered, or numbers would repeat.",
            )}
          </p>
        </header>
        {counters.length === 0 ? (
          <p className="px-4 py-6 text-center text-sm text-slate-500">
            {t("ยังไม่มีตัวนับ จะถูกสร้างเมื่อมีคำขอแรกของปี", "ຍັງບໍ່ມີຕົວນັບ ຈະຖືກສ້າງເມື່ອມີຄຳຂໍທຳອິດຂອງປີ", "No counters yet. One is created with the first request of a year.")}
          </p>
        ) : (
          <ul className="divide-y divide-slate-100">
            {counters.map((counter) => (
              <li key={counter.key} className="flex flex-wrap items-center gap-x-6 gap-y-2 px-4 py-3 sm:px-5">
                <div className="min-w-40">
                  <p className="font-mono text-sm font-medium text-slate-900">{counter.key}</p>
                  <p className="text-xs text-slate-500">
                    {t(`ออกเลขไปแล้ว ${formatNumber(counter.value, lang)} เลข`, `ອອກເລກໄປແລ້ວ ${formatNumber(counter.value, lang)} ເລກ`, `${formatNumber(counter.value, lang)} numbers issued`)}
                  </p>
                </div>
                <CounterForm counterKey={counter.key} value={counter.value} />
              </li>
            ))}
          </ul>
        )}
      </section>

      {/* Signed-in devices */}
      <section className={`${cardClass} overflow-hidden`}>
        <header className="border-b border-slate-100 bg-slate-50/70 px-4 py-3 sm:px-5">
          <h2 className="font-semibold text-slate-900">
            {t("อุปกรณ์ที่เข้าสู่ระบบอยู่", "ອຸປະກອນທີ່ເຂົ້າສູ່ລະບົບຢູ່", "Signed-in devices")}{" "}
            <span className="text-xs font-medium text-slate-400 tabular-nums">· {formatNumber(liveSessionCount, lang)}</span>
          </h2>
          <p className="mt-0.5 text-xs text-slate-500">
            {t(
              "ทุกเซสชันที่ยังใช้ได้ เรียงจากที่ใช้งานล่าสุด ออกจากระบบอุปกรณ์ใดก็ได้ ผู้ใช้จะเห็นในกิจกรรมล่าสุดของตนเอง",
              "ທຸກເຊດຊັນທີ່ຍັງໃຊ້ໄດ້ ຮຽງຈາກທີ່ໃຊ້ງານຫຼ້າສຸດ ອອກລະບົບອຸປະກອນໃດກໍໄດ້ ຜູ້ໃຊ້ຈະເຫັນໃນກິດຈະກຳຫຼ້າສຸດຂອງຕົນເອງ",
              "Every usable session, most recently active first. Any device can be signed out; the user sees it in their recent activity.",
            )}
            {liveSessionCount > MAX_SESSIONS && ` ${t(`แสดง ${MAX_SESSIONS} รายการแรก`, `ສະແດງ ${MAX_SESSIONS} ລາຍການທຳອິດ`, `Showing the first ${MAX_SESSIONS}.`)}`}
          </p>
        </header>
        {sessions.length === 0 ? (
          <p className="px-4 py-6 text-center text-sm text-slate-500">{t("ไม่มีใครเข้าสู่ระบบอยู่", "ບໍ່ມີໃຜເຂົ້າສູ່ລະບົບຢູ່", "Nobody is signed in")}</p>
        ) : (
          <ul className="divide-y divide-slate-100">
            {sessions.map((session) => (
              <li key={session.id} className="flex flex-wrap items-center gap-x-4 gap-y-2 px-4 py-3 sm:px-5">
                <div className="flex min-w-0 flex-1 basis-64 items-center gap-3">
                  <Avatar name={session.user.name} size="sm" />
                  <div className="min-w-0 leading-tight">
                    <p className="truncate text-sm font-medium text-slate-900">
                      {session.user.name}
                      {session.userId === actor.id && <span className="ml-2 text-xs font-normal text-slate-500">{t("(คุณ)", "(ທ່ານ)", "(you)")}</span>}
                    </p>
                    <p className="truncate text-xs text-slate-500">{session.user.email}</p>
                  </div>
                </div>
                <div className="min-w-0 flex-1 basis-56 text-xs text-slate-500">
                  <p className="truncate text-slate-700">
                    {deviceLabel(session.userAgent)}
                    {session.ip ? ` · ${session.ip}` : ""}
                  </p>
                  <p>{t(`ใช้งานล่าสุด ${formatDateTime(session.lastSeenAt, lang)}`, `ໃຊ້ງານຫຼ້າສຸດ ${formatDateTime(session.lastSeenAt, lang)}`, `Last active ${formatDateTime(session.lastSeenAt, lang)}`)}</p>
                  <p>{t(`หมดอายุ ${formatDateTime(session.expiresAt, lang)}`, `ໝົດອາຍຸ ${formatDateTime(session.expiresAt, lang)}`, `Expires ${formatDateTime(session.expiresAt, lang)}`)}</p>
                </div>
                {session.id === actor.sessionId ? (
                  <Badge tone="green">{t("อุปกรณ์นี้", "ອຸປະກອນນີ້", "This device")}</Badge>
                ) : (
                  <ConfirmActionButton
                    action={revokeSessionByAdmin}
                    fields={{ sessionId: session.id }}
                    label={t("ออกจากระบบ", "ອອກລະບົບ", "Sign out")}
                    pendingLabel={t("กำลังออก...", "ກຳລັງອອກ...", "Signing out...")}
                    confirmText={t(`ออกจากระบบอุปกรณ์นี้ของ ${session.user.name}?`, `ອອກລະບົບອຸປະກອນນີ້ຂອງ ${session.user.name} ບໍ?`, `Sign ${session.user.name} out of this device?`)}
                    compact
                  />
                )}
              </li>
            ))}
          </ul>
        )}
      </section>

      {/* Housekeeping */}
      <section className={`${cardClass} space-y-4 p-5 sm:p-6`}>
        <div>
          <h2 className="font-semibold text-slate-900">{t("ล้างข้อมูลเก่า", "ລ້າງຂໍ້ມູນເກົ່າ", "Clear old data")}</h2>
          <p className="mt-0.5 text-xs text-slate-500">
            {t(
              `ตารางเหล่านี้โตขึ้นเรื่อยๆ ลบได้เฉพาะรายการที่จบไปแล้วเกิน ${PURGE_AFTER_DAYS} วัน เซสชันที่ยังใช้อยู่และการแจ้งเตือนที่ยังไม่อ่านจะไม่ถูกแตะ`,
              `ຕາຕະລາງເຫຼົ່ານີ້ໃຫຍ່ຂຶ້ນເລື້ອຍໆ ລຶບໄດ້ສະເພາະລາຍການທີ່ຈົບໄປແລ້ວເກີນ ${PURGE_AFTER_DAYS} ວັນ ເຊດຊັນທີ່ຍັງໃຊ້ຢູ່ ແລະ ການແຈ້ງເຕືອນທີ່ຍັງບໍ່ອ່ານຈະບໍ່ຖືກແຕະ`,
              `These tables only grow. Only entries that ended more than ${PURGE_AFTER_DAYS} days ago are deleted; live sessions and unread notifications are never touched.`,
            )}
          </p>
        </div>
        <dl className="grid gap-4 sm:grid-cols-2">
          <div className="rounded-xl bg-slate-50 p-4 ring-1 ring-slate-200 ring-inset">
            <dt className="text-sm font-medium text-slate-800">{t("เซสชันที่จบแล้ว", "ເຊດຊັນທີ່ຈົບແລ້ວ", "Ended sessions")}</dt>
            <dd className="mt-1 text-xs text-slate-500">
              {t(`${formatNumber(endedSessions, lang)} รายการเก่ากว่า ${PURGE_AFTER_DAYS} วัน`, `${formatNumber(endedSessions, lang)} ລາຍການເກົ່າກວ່າ ${PURGE_AFTER_DAYS} ວັນ`, `${formatNumber(endedSessions, lang)} older than ${PURGE_AFTER_DAYS} days`)}
            </dd>
            <dd className="mt-3">
              <ConfirmActionButton
                action={purgeEndedSessions}
                fields={{}}
                label={t("ลบเซสชันเก่า", "ລຶບເຊດຊັນເກົ່າ", "Delete old sessions")}
                pendingLabel={t("กำลังลบ...", "ກຳລັງລຶບ...", "Deleting...")}
                confirmText={t(`ลบเซสชันที่จบไปแล้วเกิน ${PURGE_AFTER_DAYS} วันทั้งหมด?`, `ລຶບເຊດຊັນທີ່ຈົບໄປແລ້ວເກີນ ${PURGE_AFTER_DAYS} ວັນທັງໝົດບໍ?`, `Delete every session that ended more than ${PURGE_AFTER_DAYS} days ago?`)}
                variant="secondary"
                compact
              />
            </dd>
          </div>
          <div className="rounded-xl bg-slate-50 p-4 ring-1 ring-slate-200 ring-inset">
            <dt className="text-sm font-medium text-slate-800">{t("การแจ้งเตือนความปลอดภัย", "ການແຈ້ງເຕືອນຄວາມປອດໄພ", "Security notifications")}</dt>
            <dd className="mt-1 text-xs text-slate-500">
              {t(
                `ทั้งหมด ${formatNumber(notifications, lang)} · ยังไม่อ่าน ${formatNumber(unreadNotifications, lang)} · อ่านแล้วเกิน ${PURGE_AFTER_DAYS} วัน ${formatNumber(oldReadNotifications, lang)}`,
                `ທັງໝົດ ${formatNumber(notifications, lang)} · ຍັງບໍ່ອ່ານ ${formatNumber(unreadNotifications, lang)} · ອ່ານແລ້ວເກີນ ${PURGE_AFTER_DAYS} ວັນ ${formatNumber(oldReadNotifications, lang)}`,
                `${formatNumber(notifications, lang)} in all · ${formatNumber(unreadNotifications, lang)} unread · ${formatNumber(oldReadNotifications, lang)} read more than ${PURGE_AFTER_DAYS} days ago`,
              )}
            </dd>
            <dd className="mt-3">
              <ConfirmActionButton
                action={purgeReadNotifications}
                fields={{}}
                label={t("ลบการแจ้งเตือนที่อ่านแล้ว", "ລຶບການແຈ້ງເຕືອນທີ່ອ່ານແລ້ວ", "Delete read notifications")}
                pendingLabel={t("กำลังลบ...", "ກຳລັງລຶບ...", "Deleting...")}
                confirmText={t(`ลบการแจ้งเตือนที่อ่านแล้วเกิน ${PURGE_AFTER_DAYS} วันทั้งหมด?`, `ລຶບການແຈ້ງເຕືອນທີ່ອ່ານແລ້ວເກີນ ${PURGE_AFTER_DAYS} ວັນທັງໝົດບໍ?`, `Delete every notification read more than ${PURGE_AFTER_DAYS} days ago?`)}
                variant="secondary"
                compact
              />
            </dd>
          </div>
        </dl>
      </section>
    </div>
  );
}
