import "server-only";
import { cookies } from "next/headers";
import { TOAST_COOKIE, type ToastKey } from "./notifications";

/** A short green message for the next page: a cookie the page reads once and removes. Never anything private. */
export async function flashToast(key: ToastKey): Promise<void> {
  (await cookies()).set(TOAST_COOKIE, key, { path: "/", maxAge: 30, sameSite: "lax" });
}
