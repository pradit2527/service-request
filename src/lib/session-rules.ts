// Rules about a stored session that need no database access, so they can be unit-tested.
// A session is a row (tbl_auth_sessions); the cookie only carries its id, signed. That is what lets one device be
// signed out without the others, and lets the server end a session that has sat idle.

/** How much longer than the policy's idle time the server waits, so the browser's own warning and logout come first. */
export const IDLE_GRACE_MINUTES = 2;
/** The "last seen" time is written at most this often, not on every request. */
export const TOUCH_EVERY_SECONDS = 60;
/** How long the "you are about to be signed out" warning counts down (the standard: one minute). */
export const IDLE_WARNING_SECONDS = 60;

export type SessionEnd = "revoked" | "expired" | "idle";

export type StoredSession = { expiresAt: Date; revokedAt: Date | null; lastSeenAt: Date };

/**
 * Why a stored session can no longer be used, or null while it can. `idleMinutes` is the policy's value; 0 turns the
 * idle rule off.
 */
export function sessionEnd(session: StoredSession, now: Date, idleMinutes: number): SessionEnd | null {
  if (session.revokedAt !== null) return "revoked";
  if (session.expiresAt.getTime() <= now.getTime()) return "expired";
  if (idleMinutes > 0 && now.getTime() - session.lastSeenAt.getTime() > (idleMinutes + IDLE_GRACE_MINUTES) * 60_000) return "idle";
  return null;
}

export function shouldTouch(lastSeenAt: Date, now: Date): boolean {
  return now.getTime() - lastSeenAt.getTime() >= TOUCH_EVERY_SECONDS * 1000;
}

/** Seconds of no activity after which the browser shows the warning: the idle time less the warning itself. */
export function idleWarningAfterSeconds(idleMinutes: number): number {
  return Math.max(0, idleMinutes * 60 - IDLE_WARNING_SECONDS);
}

const BROWSERS: [RegExp, string][] = [
  [/Edg(e|A|iOS)?\//, "Edge"],
  [/OPR\/|Opera/, "Opera"],
  [/SamsungBrowser\//, "Samsung Internet"],
  [/Firefox\/|FxiOS\//, "Firefox"],
  [/Chrome\/|CriOS\//, "Chrome"],
  [/Safari\//, "Safari"],
];

const SYSTEMS: [RegExp, string][] = [
  [/iPhone|iPad|iPod/, "iOS"],
  [/Android/, "Android"],
  [/Windows/, "Windows"],
  [/Mac OS X|Macintosh/, "macOS"],
  [/CrOS/, "ChromeOS"],
  [/Linux/, "Linux"],
];

/** A short name for a device from its user agent, such as "Chrome · Windows". Never the whole string. */
export function deviceLabel(userAgent: string | null | undefined): string {
  if (!userAgent) return "Unknown device";
  const browser = BROWSERS.find(([pattern]) => pattern.test(userAgent))?.[1];
  const system = SYSTEMS.find(([pattern]) => pattern.test(userAgent))?.[1];
  return [browser, system].filter(Boolean).join(" · ") || "Unknown device";
}

/** The caller's address from the proxy headers: the first of X-Forwarded-For, else X-Real-IP. Kept short. */
export function clientIp(forwardedFor: string | null, realIp: string | null): string | null {
  const first = forwardedFor?.split(",")[0]?.trim() || realIp?.trim() || "";
  return first === "" ? null : first.slice(0, 64);
}
