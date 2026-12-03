// Reads the stored account security policy. One row (id 1); until an administrator saves it, the standard's values apply.

import "server-only";
import { cache } from "react";
import { db } from "./db";
import { normalizePolicy, type SecurityPolicy } from "./security-policy";

export const SECURITY_POLICY_ID = 1;

/** The policy in force. Read once per request, so a change applies to the next request everywhere. */
export const getSecurityPolicy = cache(async (): Promise<SecurityPolicy> => {
  const row = await db.securityPolicy.findUnique({
    where: { id: SECURITY_POLICY_ID },
    select: { lockAttempts: true, lockMinutes: true, sessionDays: true, idleMinutes: true, tempPasswordHours: true },
  });
  return normalizePolicy(row);
});
