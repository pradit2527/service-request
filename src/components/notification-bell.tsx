"use client";

import { useEffect, useState } from "react";
import { Bell, X } from "lucide-react";
import { markNotificationsRead } from "@/app/actions/users";
import { useT } from "@/components/lang-provider";

export type BellItem = { id: string; text: string; unread: boolean };

/**
 * The bell and its "recent activity" panel (ATECH Auth W-07): a red dot on the bell while something is unread, a blue
 * dot on each unread line. Opening the panel marks everything read. The panel is 380px wide on a desktop and the full
 * width on a phone.
 */
export function NotificationBell({ items, unread }: { items: BellItem[]; unread: number }) {
  const t = useT();
  const [open, setOpen] = useState(false);
  const [seen, setSeen] = useState(false);
  const showDot = unread > 0 && !seen;

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  function toggle() {
    const next = !open;
    setOpen(next);
    if (next && unread > 0 && !seen) {
      setSeen(true);
      void markNotificationsRead();
    }
  }

  const title = t("กิจกรรมล่าสุด", "ກິດຈະກຳລ່າສຸດ", "Recent activity");

  return (
    <>
      <button
        type="button"
        onClick={toggle}
        aria-label={showDot ? t(`${title} (มีรายการใหม่)`, `${title} (ມີລາຍການໃໝ່)`, `${title} (new)`) : title}
        aria-expanded={open}
        title={title}
        className="relative rounded-lg p-2 text-slate-400 transition hover:bg-white/10 hover:text-white"
      >
        <Bell className="h-4 w-4" aria-hidden />
        {showDot && <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-red-500 ring-2 ring-slate-950" aria-hidden />}
      </button>

      {open && (
        <div className="fixed inset-0 z-50" role="dialog" aria-modal="true" aria-label={title}>
          <button type="button" aria-label={t("ปิด", "ປິດ", "Close")} onClick={() => setOpen(false)} className="absolute inset-0 cursor-default bg-slate-950/20" />
          <div className="absolute inset-x-0 top-14 max-h-[70dvh] overflow-hidden rounded-b-2xl bg-white shadow-2xl ring-1 ring-slate-200 xl:inset-x-auto xl:top-auto xl:bottom-4 xl:left-[18.5rem] xl:w-[380px] xl:rounded-2xl">
            <div className="flex items-center justify-between border-b border-slate-100 px-4 py-3">
              <h2 className="text-sm font-semibold text-slate-900">{title}</h2>
              <button type="button" onClick={() => setOpen(false)} aria-label={t("ปิด", "ປິດ", "Close")} className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700">
                <X className="h-4 w-4" aria-hidden />
              </button>
            </div>
            {items.length === 0 ? (
              <p className="px-4 py-8 text-center text-sm text-slate-500">{t("ยังไม่มีกิจกรรม", "ຍັງບໍ່ມີກິດຈະກຳ", "Nothing yet")}</p>
            ) : (
              <ul className="max-h-[60dvh] divide-y divide-slate-100 overflow-y-auto">
                {items.map((item) => (
                  <li key={item.id} className="flex gap-2.5 px-4 py-3 text-sm text-slate-700">
                    <span className={`mt-1.5 h-2 w-2 shrink-0 rounded-full ${item.unread ? "bg-blue-500" : "bg-transparent"}`} aria-hidden />
                    <span className="min-w-0 break-words">{item.text}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      )}
    </>
  );
}
