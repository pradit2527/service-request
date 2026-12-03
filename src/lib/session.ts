import "server-only";
import { cookies } from "next/headers";
import { cookieSecure } from "./env";
import { SESSION_COOKIE, signSession } from "./jwt";
import { sessionSeconds } from "./security-policy";
import { getSecurityPolicy } from "./security-policy-store";

/**
 * `maxAgeSeconds` keeps the cookie for that long; without it the browser drops the cookie when it closes, which is
 * what leaving "keep me signed in" unticked means.
 */
export function sessionCookieOptions(maxAgeSeconds?: number) {
  return {
    httpOnly: true,
    secure: cookieSecure(),
    sameSite: "lax" as const,
    path: "/",
    ...(maxAgeSeconds === undefined ? {} : { maxAge: maxAgeSeconds }),
  };
}

/** The signed token of a new session and its lifetime, both from the security policy. */
export async function newSessionToken(userId: string): Promise<{ token: string; maxAgeSeconds: number }> {
  const maxAgeSeconds = sessionSeconds(await getSecurityPolicy());
  return { token: await signSession(userId, maxAgeSeconds), maxAgeSeconds };
}

/**
 * Opens a session in this browser. The session itself always lasts as long as the policy says; `remember: false`
 * only makes the browser forget it when it closes.
 */
export async function createSession(userId: string, options: { remember?: boolean } = {}): Promise<void> {
  const { token, maxAgeSeconds } = await newSessionToken(userId);
  (await cookies()).set(SESSION_COOKIE, token, sessionCookieOptions(options.remember === false ? undefined : maxAgeSeconds));
}

export async function deleteSession(): Promise<void> {
  (await cookies()).delete(SESSION_COOKIE);
}
