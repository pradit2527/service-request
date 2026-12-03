import "server-only";
import { cookies, headers } from "next/headers";
import type { Prisma } from "@prisma/client";
import { db } from "./db";
import { cookieSecure } from "./env";
import { SESSION_COOKIE, signSession, verifySessionToken } from "./jwt";
import { sessionSeconds } from "./security-policy";
import { getSecurityPolicy } from "./security-policy-store";
import { clientIp } from "./session-rules";

type SessionClient = Pick<Prisma.TransactionClient, "authSession">;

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

/** The browser and address of the request being served, for the session row and for notifications. */
export async function requestDevice(): Promise<{ userAgent: string | null; ip: string | null }> {
  const all = await headers();
  return { userAgent: all.get("user-agent")?.slice(0, 300) ?? null, ip: clientIp(all.get("x-forwarded-for"), all.get("x-real-ip")) };
}

/**
 * Stores a new session for this request's device and signs the token that names it. Both last as long as the
 * security policy says.
 */
export async function openSession(userId: string): Promise<{ token: string; maxAgeSeconds: number; sessionId: string }> {
  const maxAgeSeconds = sessionSeconds(await getSecurityPolicy());
  const device = await requestDevice();
  const row = await db.authSession.create({
    data: { userId, expiresAt: new Date(Date.now() + maxAgeSeconds * 1000), userAgent: device.userAgent, ip: device.ip },
    select: { id: true },
  });
  return { token: await signSession(userId, maxAgeSeconds, row.id), maxAgeSeconds, sessionId: row.id };
}

/**
 * Opens a session in this browser. The session itself always lasts as long as the policy says; `remember: false`
 * only makes the browser forget it when it closes.
 */
export async function createSession(userId: string, options: { remember?: boolean } = {}): Promise<string> {
  const { token, maxAgeSeconds, sessionId } = await openSession(userId);
  (await cookies()).set(SESSION_COOKIE, token, sessionCookieOptions(options.remember === false ? undefined : maxAgeSeconds));
  return sessionId;
}

/** The id of the stored session this browser's cookie names, if it has one. */
export async function currentSessionId(): Promise<string | null> {
  const payload = await verifySessionToken((await cookies()).get(SESSION_COOKIE)?.value);
  return payload?.sid ?? null;
}

export async function revokeSession(sessionId: string, reason: string, client: SessionClient = db): Promise<void> {
  await client.authSession.updateMany({ where: { id: sessionId, revokedAt: null }, data: { revokedAt: new Date(), revokedReason: reason } });
}

/** Signs the account out everywhere except `keepSessionId` (or everywhere, without one). Returns how many devices. */
export async function revokeSessions(userId: string, reason: string, keepSessionId: string | null, client: SessionClient = db): Promise<number> {
  const result = await client.authSession.updateMany({
    where: { userId, revokedAt: null, expiresAt: { gt: new Date() }, ...(keepSessionId ? { id: { not: keepSessionId } } : {}) },
    data: { revokedAt: new Date(), revokedReason: reason },
  });
  return result.count;
}

/** Ends this browser's session: the stored row is revoked, so the token is useless even if it was copied, and the cookie goes. */
export async function deleteSession(reason: string = "logout"): Promise<void> {
  const sessionId = await currentSessionId();
  if (sessionId) await revokeSession(sessionId, reason);
  (await cookies()).delete(SESSION_COOKIE);
}
