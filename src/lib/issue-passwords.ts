// Which accounts `npm run users:issue-passwords` gives a temporary password to, and how its arguments are read.
// Pure module, so it can be unit-tested; the script itself (prisma/issue-passwords.ts) does the database work.

import { isRole, type Role } from "./labels";

export type IssueArgs =
  | { ok: true; role: Role | null; email: string | null; replaceExisting: boolean; dryRun: boolean }
  | { ok: false; error: string };

export const ISSUE_USAGE =
  "Usage: npm run users:issue-passwords -- [--role EMPLOYEE|MANAGER|IT_STAFF|ADMIN] [--email someone@company.com] [--replace-existing] [--dry-run]";

/** Reads the command line. Anything it does not know is an error, so a typing mistake never widens what is changed. */
export function parseIssueArgs(argv: readonly string[]): IssueArgs {
  let role: Role | null = null;
  let email: string | null = null;
  let replaceExisting = false;
  let dryRun = false;
  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    if (arg === "--dry-run") dryRun = true;
    else if (arg === "--replace-existing") replaceExisting = true;
    else if (arg === "--role") {
      const value = argv[++i];
      if (!isRole(value)) return { ok: false, error: `--role needs one of EMPLOYEE, MANAGER, IT_STAFF, ADMIN.\n${ISSUE_USAGE}` };
      role = value;
    } else if (arg === "--email") {
      const value = argv[++i]?.trim().toLowerCase();
      if (!value || !value.includes("@")) return { ok: false, error: `--email needs an email address.\n${ISSUE_USAGE}` };
      email = value;
    } else {
      return { ok: false, error: `Unknown argument "${arg}".\n${ISSUE_USAGE}` };
    }
  }
  return { ok: true, role, email, replaceExisting, dryRun };
}

export type IssueCandidate = { id: string; email: string; name: string; role: Role; isActive: boolean; hasPassword: boolean };

/**
 * The accounts that get a temporary password, and the ones left alone with the reason. Without --replace-existing,
 * an account that already has a password (its own or a temporary one) is never touched: running the command twice
 * cannot lock out someone who has already signed in. A switched-off account never gets one.
 */
export function planIssue(
  users: readonly IssueCandidate[],
  options: { role: Role | null; email: string | null; replaceExisting: boolean },
): { issue: IssueCandidate[]; skip: { user: IssueCandidate; reason: string }[] } {
  const issue: IssueCandidate[] = [];
  const skip: { user: IssueCandidate; reason: string }[] = [];
  for (const user of users) {
    if (options.role && user.role !== options.role) continue;
    if (options.email && user.email.toLowerCase() !== options.email) continue;
    if (!user.isActive) skip.push({ user, reason: "switched off" });
    else if (user.hasPassword && !options.replaceExisting) skip.push({ user, reason: "already has a password" });
    else issue.push(user);
  }
  return { issue, skip };
}
