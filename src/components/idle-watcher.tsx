"use client";

import { useEffect, useRef, useState } from "react";
import { Clock } from "lucide-react";
import { idleLogout, keepSessionAlive } from "@/app/actions/auth";
import { useT } from "@/components/lang-provider";
import { TOUCH_EVERY_SECONDS, idleWarningAfterSeconds } from "@/lib/session-rules";
import { btnPrimary, btnSecondary } from "@/lib/ui";

// The last moment the person did anything, shared by every tab of this browser: working in one tab must not sign
// the others out.
const ACTIVITY_KEY = "srm-last-activity";

function sharedActivity(own: number): number {
  try {
    return Math.max(own, Number(window.localStorage.getItem(ACTIVITY_KEY) ?? 0) || 0);
  } catch {
    return own;
  }
}

function clock(seconds: number): string {
  return `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, "0")}`;
}

/**
 * Signs the person out after `idleMinutes` without activity (the security policy; 0 turns it off). One minute before,
 * a warning counts down with "keep working" and "sign out"; when it runs out the session ends and the sign-in page
 * says why. While the person is active without loading anything from the server, the server is told about once a
 * minute, so it does not end the session from its side.
 */
export function IdleWatcher({ idleMinutes }: { idleMinutes: number }) {
  const t = useT();
  const [secondsLeft, setSecondsLeft] = useState<number | null>(null);
  const lastActivity = useRef(0);
  const warning = useRef(false);

  function keepWorking() {
    lastActivity.current = Date.now();
    try {
      window.localStorage.setItem(ACTIVITY_KEY, String(lastActivity.current));
    } catch {
      // Storage can be refused; this tab still knows.
    }
    warning.current = false;
    setSecondsLeft(null);
    void keepSessionAlive();
  }

  useEffect(() => {
    if (idleMinutes <= 0) return;
    const limit = idleMinutes * 60;
    const warnAfter = idleWarningAfterSeconds(idleMinutes);
    lastActivity.current = Date.now();
    let lastPing = Date.now();
    let active = false;
    let ended = false;

    const onActivity = () => {
      // Once the warning is up, only its own button counts: moving the mouse towards it must not dismiss it.
      if (warning.current) return;
      lastActivity.current = Date.now();
      active = true;
    };
    const events = ["pointerdown", "keydown", "scroll", "touchstart", "mousemove"] as const;
    for (const name of events) window.addEventListener(name, onActivity, { passive: true });

    const timer = window.setInterval(() => {
      if (ended) return;
      const now = Date.now();
      if (active) {
        try {
          window.localStorage.setItem(ACTIVITY_KEY, String(lastActivity.current));
        } catch {
          // Storage can be refused; this tab still knows.
        }
      }
      const idleFor = (now - sharedActivity(lastActivity.current)) / 1000;
      if (idleFor >= limit) {
        ended = true;
        void idleLogout();
        return;
      }
      const warn = idleFor >= warnAfter;
      warning.current = warn;
      setSecondsLeft(warn ? Math.max(1, Math.ceil(limit - idleFor)) : null);
      if (active && now - lastPing >= TOUCH_EVERY_SECONDS * 1000) {
        active = false;
        lastPing = now;
        void keepSessionAlive();
      }
    }, 1000);

    return () => {
      window.clearInterval(timer);
      for (const name of events) window.removeEventListener(name, onActivity);
    };
  }, [idleMinutes]);

  if (secondsLeft === null) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-slate-950/50 p-0 backdrop-blur-sm sm:items-center sm:p-4" role="alertdialog" aria-modal="true" aria-labelledby="idle-title">
      <div className="w-full rounded-t-2xl bg-white p-6 shadow-2xl sm:max-w-sm sm:rounded-2xl">
        <div className="flex items-center gap-3">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-amber-100 text-amber-700">
            <Clock className="h-5 w-5" aria-hidden />
          </span>
          <h2 id="idle-title" className="text-base font-semibold text-slate-900">
            {t("กำลังจะออกจากระบบ", "ກຳລັງຈະອອກຈາກລະບົບ", "You are about to be signed out")}
          </h2>
        </div>
        <p className="mt-3 text-sm text-slate-600">
          {t(
            `ไม่ได้ใช้งานมา ${idleMinutes - 1} นาที ระบบจะออกจากระบบให้อัตโนมัติใน`,
            `ບໍ່ໄດ້ໃຊ້ງານມາ ${idleMinutes - 1} ນາທີ ລະບົບຈະອອກຈາກລະບົບໃຫ້ອັດຕະໂນມັດໃນ`,
            `Nothing has happened for ${idleMinutes - 1} ${idleMinutes - 1 === 1 ? "minute" : "minutes"}. You will be signed out in`,
          )}
        </p>
        <p className="mt-2 text-center font-mono text-3xl font-semibold text-slate-900" aria-live="polite">
          {clock(secondsLeft)}
        </p>
        <div className="mt-5 flex flex-col gap-2 sm:flex-row-reverse">
          <button type="button" onClick={keepWorking} className={`${btnPrimary} w-full sm:flex-1`} autoFocus>
            {t("ใช้งานต่อ", "ໃຊ້ງານຕໍ່", "Keep working")}
          </button>
          <button type="button" onClick={() => void idleLogout()} className={`${btnSecondary} w-full sm:flex-1`}>
            {t("ออกจากระบบ", "ອອກຈາກລະບົບ", "Sign out")}
          </button>
        </div>
      </div>
    </div>
  );
}
