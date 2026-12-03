"use client";

import { useEffect, useState } from "react";
import { CircleCheck } from "lucide-react";
import { useLang } from "@/components/lang-provider";
import { TOASTS, TOAST_COOKIE, isToastKey, type ToastKey } from "@/lib/notifications";

function readToastCookie(): ToastKey | null {
  const found = document.cookie.split("; ").find((part) => part.startsWith(`${TOAST_COOKIE}=`));
  const value = found?.slice(TOAST_COOKIE.length + 1);
  return isToastKey(value) ? value : null;
}

/**
 * The short light-green message after an action (the standard's toasts): bottom right on a desktop, bottom centre on
 * a phone. A server action leaves its key in a short-lived cookie; this shows it once and removes the cookie.
 */
export function FlashToast() {
  const lang = useLang();
  const [toast, setToast] = useState<ToastKey | null>(null);

  useEffect(() => {
    const show = window.setTimeout(() => {
      const key = readToastCookie();
      if (!key) return;
      document.cookie = `${TOAST_COOKIE}=; path=/; max-age=0`;
      setToast(key);
    }, 0);
    return () => window.clearTimeout(show);
  }, []);

  useEffect(() => {
    if (!toast) return;
    const hide = window.setTimeout(() => setToast(null), 4000);
    return () => window.clearTimeout(hide);
  }, [toast]);

  if (!toast) return null;
  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-4 z-50 flex justify-center px-4 sm:inset-x-auto sm:right-6 sm:bottom-6 sm:justify-end sm:px-0">
      <p role="status" className="flex items-center gap-2 rounded-xl bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-800 shadow-lg ring-1 ring-emerald-200">
        <CircleCheck className="h-4 w-4 shrink-0" aria-hidden />
        {TOASTS[toast][lang]}
      </p>
    </div>
  );
}
