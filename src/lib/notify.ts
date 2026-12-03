// The one sender of security notifications (ATECH Auth Standard, section 4). Everything that tells a user about a
// security event calls notifySecurity(). It writes the in-app notification; when a WhatsApp, SMS or email provider
// exists, it is called from here and nowhere else. Sending must never stop the sign-in or the change that caused it,
// so failures are logged and swallowed.

import "server-only";
import type { Prisma } from "@prisma/client";
import { db } from "./db";
import type { SecurityEvent } from "./notifications";
import { deviceLabel } from "./session-rules";

type NotifyClient = Pick<Prisma.TransactionClient, "notification">;

export async function notifySecurity(
  userId: string,
  event: SecurityEvent,
  data: { userAgent?: string | null; ip?: string | null; detail?: string | number | null } = {},
  client: NotifyClient = db,
): Promise<void> {
  try {
    await client.notification.create({
      data: {
        userId,
        event,
        device: data.userAgent === undefined ? null : deviceLabel(data.userAgent),
        ip: data.ip ?? null,
        detail: data.detail === undefined || data.detail === null ? null : String(data.detail).slice(0, 100),
      },
    });
  } catch (error) {
    console.error(`Could not write the ${event} notification`, error);
  }
}

/** The latest notifications of one user, newest first, and how many are unread. */
export async function listNotifications(userId: string, take = 20) {
  const [items, unread] = await Promise.all([
    db.notification.findMany({
      where: { userId },
      orderBy: { createdAt: "desc" },
      take,
      select: { id: true, event: true, device: true, ip: true, detail: true, readAt: true, createdAt: true },
    }),
    db.notification.count({ where: { userId, readAt: null } }),
  ]);
  return { items, unread };
}
