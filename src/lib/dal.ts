// Data access layer: the single place that turns a session cookie into a trusted user.
// The user is re-read from the database on every request, so deactivation and role changes apply immediately.

import "server-only";
import { cache } from "react";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { db } from "./db";
import { SESSION_COOKIE, verifySessionToken } from "./jwt";
import type { Role } from "./labels";
import { sessionPredatesPasswordChange } from "./login-rules";
import { canEditKb, canManageSystem, isStaff } from "./permissions";
import { getSecurityPolicy } from "./security-policy-store";
import { sessionEnd, shouldTouch, type SessionEnd } from "./session-rules";

export type CurrentUser = {
  id: string;
  email: string;
  name: string;
  image: string | null;
  role: Role;
  department: string | null;
  phone: string | null;
  /** An administrator gave this person a temporary password: they must choose their own before using anything else. */
  mustChangePassword: boolean;
  /** The managers who are away and have named this person to approve in their place right now (see permissions.ts). */
  actingFor: string[];
  /** May mark a request as completed (see permissions.ts). Read on every request, so it applies at once. */
  canClose: boolean;
  /** May hand a request to someone of the IT team (see permissions.ts). Read on every request, so it applies at once. */
  canAssign: boolean;
  /** The stored session of this browser; null for a sign-in from before sessions were stored. */
  sessionId: string | null;
};

/** Why this request's session was refused, when it was: the sign-in page tells someone signed out for being idle. */
const sessionRefusal = cache((): { reason: SessionEnd | null } => ({ reason: null }));

/**
 * Whether the stored session named by the token can still be used. An idle one is ended here; a live one has its
 * "last seen" time moved on, at most once a minute.
 */
async function storedSessionIsLive(sessionId: string, userId: string): Promise<boolean> {
  const row = await db.authSession.findUnique({
    where: { id: sessionId },
    select: { userId: true, expiresAt: true, revokedAt: true, lastSeenAt: true },
  });
  if (!row || row.userId !== userId) return false;

  const now = new Date();
  const end = sessionEnd(row, now, (await getSecurityPolicy()).idleMinutes);
  if (end) {
    sessionRefusal().reason = end;
    if (end === "idle") {
      await db.authSession.updateMany({ where: { id: sessionId, revokedAt: null }, data: { revokedAt: now, revokedReason: "idle" } });
    }
    return false;
  }
  if (shouldTouch(row.lastSeenAt, now)) {
    await db.authSession.updateMany({ where: { id: sessionId }, data: { lastSeenAt: now } });
  }
  return true;
}

export const getCurrentUser = cache(async (): Promise<CurrentUser | null> => {
  const token = (await cookies()).get(SESSION_COOKIE)?.value;
  const session = await verifySessionToken(token);
  if (!session) return null;

  const row = await db.user.findUnique({
    where: { id: session.sub, isActive: true },
    select: {
      id: true,
      email: true,
      name: true,
      image: true,
      role: true,
      department: true,
      phone: true,
      mustChangePassword: true,
      passwordChangedAt: true,
      canCloseRequests: true,
      canAssignRequests: true,
    },
  });
  if (!row) return null;
  if (session.sid) {
    if (!(await storedSessionIsLive(session.sid, row.id))) return null;
  } else if (sessionPredatesPasswordChange(session.iat, row.passwordChangedAt)) {
    // A sign-in from before sessions were stored: changing the password ends every one of those opened before it.
    return null;
  }

  // Only a manager can approve, so only a manager can stand in for another. Read on every request like the role is,
  // so a stand-in begins and ends on the dot.
  const now = new Date();
  const standingIn =
    row.role === "MANAGER"
      ? await db.approvalDelegation.findMany({
          where: { delegateId: row.id, revokedAt: null, startsAt: { lte: now }, endsAt: { gt: now }, manager: { isActive: true } },
          select: { managerId: true },
        })
      : [];

  return {
    id: row.id,
    email: row.email,
    name: row.name,
    image: row.image,
    role: row.role,
    department: row.department,
    phone: row.phone,
    mustChangePassword: row.mustChangePassword,
    actingFor: standingIn.map((delegation) => delegation.managerId),
    canClose: row.canCloseRequests,
    canAssign: row.canAssignRequests,
    sessionId: session.sid ?? null,
  };
});

/**
 * A signed-in user, even one who still has to choose a password. Only the profile page, where that is done, and the
 * actions on it use this; everything else goes through requireUser().
 */
export async function requireSignedInUser(): Promise<CurrentUser> {
  const user = await getCurrentUser();
  if (!user) redirect(sessionRefusal().reason === "idle" ? "/login?reason=idle" : "/login");
  return user;
}

/** A signed-in user who owes nothing: someone with a temporary password is sent to the screen where they replace it. */
export async function requireUser(): Promise<CurrentUser> {
  const user = await requireSignedInUser();
  if (user.mustChangePassword) redirect("/set-password");
  return user;
}

export async function requireStaff(): Promise<CurrentUser> {
  const user = await requireUser();
  if (!isStaff(user)) redirect("/");
  return user;
}

/** Administrators and managers: the people who use the system management menu. */
export async function requireSystemManager(): Promise<CurrentUser> {
  const user = await requireUser();
  if (!canManageSystem(user)) redirect("/");
  return user;
}

/** Who may write knowledge base articles: IT staff, administrators and managers. */
export async function requireKbEditor(): Promise<CurrentUser> {
  const user = await requireUser();
  if (!canEditKb(user)) redirect("/");
  return user;
}
