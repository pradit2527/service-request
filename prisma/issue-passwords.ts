// Gives accounts a temporary password from the command line, on the server itself: the way to hand everybody their
// first password when nobody has one yet.
//
//   npm run users:issue-passwords -- --dry-run              show who would get one, change nothing
//   npm run users:issue-passwords                           every active account that has no password yet
//   npm run users:issue-passwords -- --role IT_STAFF        only that role
//   npm run users:issue-passwords -- --email a@company.com  only that person
//   npm run users:issue-passwords -- --replace-existing     also accounts that already have a password (signs them out)
//
// The system makes each password; nobody chooses it. It is printed once, here, and stored only as a hash. It works for
// the time the security policy gives (24 hours by default) and must be replaced at the first sign-in. Hand each
// person theirs privately, and clear the terminal afterwards.

import { PrismaClient } from "@prisma/client";
import { databaseLabel } from "../src/lib/admin-bootstrap";
import { parseIssueArgs, planIssue } from "../src/lib/issue-passwords";
import { tempPasswordExpiry } from "../src/lib/login-rules";
import { hashPassword } from "../src/lib/password-hash";
import { normalizePolicy } from "../src/lib/security-policy";
import { generateTemporaryPassword } from "../src/lib/temp-password";

try {
  process.loadEnvFile(); // tsx does not read .env by itself
} catch {
  // No .env file: rely on variables already in the environment.
}

async function main() {
  const args = parseIssueArgs(process.argv.slice(2));
  if (!args.ok) throw new Error(args.error);

  console.log(`Database: ${databaseLabel(process.env.DATABASE_URL)}`);
  const db = new PrismaClient();
  try {
    const rows = await db.user.findMany({
      select: { id: true, email: true, name: true, role: true, isActive: true, passwordHash: true },
      orderBy: [{ role: "asc" }, { name: "asc" }],
    });
    const plan = planIssue(
      rows.map((row) => ({ id: row.id, email: row.email, name: row.name, role: row.role, isActive: row.isActive, hasPassword: row.passwordHash !== null })),
      args,
    );

    for (const { user, reason } of plan.skip) console.log(`  skipped  ${user.role.padEnd(9)} ${user.name} <${user.email}> (${reason})`);
    if (plan.issue.length === 0) {
      console.log("Nobody to give a temporary password to. Use --replace-existing to replace passwords that exist.");
      return;
    }
    if (args.dryRun) {
      for (const user of plan.issue) console.log(`  would issue  ${user.role.padEnd(9)} ${user.name} <${user.email}>`);
      console.log(`Dry run: ${plan.issue.length} would get a temporary password. Nothing was changed.`);
      return;
    }

    const policy = normalizePolicy(await db.securityPolicy.findUnique({ where: { id: 1 } }));
    const now = new Date();
    const expiresAt = tempPasswordExpiry(now, policy);
    console.log("");
    console.log("ROLE      NAME <EMAIL>  ->  TEMPORARY PASSWORD");
    for (const user of plan.issue) {
      const password = generateTemporaryPassword();
      await db.$transaction([
        db.user.update({
          where: { id: user.id },
          data: {
            passwordHash: await hashPassword(password),
            mustChangePassword: true,
            tempPasswordExpiresAt: expiresAt,
            passwordChangedAt: now,
            failedLoginCount: 0,
            lockedUntil: null,
          },
        }),
        // Whoever is signed in as this person is signed out: the password they knew, if any, is gone.
        db.authSession.updateMany({ where: { userId: user.id, revokedAt: null }, data: { revokedAt: now, revokedReason: "password_reset" } }),
        db.notification.create({ data: { userId: user.id, event: "password_reset_by_admin" } }),
      ]);
      console.log(`${user.role.padEnd(9)} ${user.name} <${user.email}>  ->  ${password}`);
    }
    console.log("");
    console.log(`Done: ${plan.issue.length} temporary password(s), valid until ${expiresAt.toISOString()} (${policy.tempPasswordHours} hours).`);
    console.log("Each person signs in with their email and this password, then must set their own.");
    console.log("These passwords are shown only now. Hand them over privately and clear this terminal (run: clear).");
  } finally {
    await db.$disconnect();
  }
}

main().catch((error) => {
  console.error(error instanceof Error ? error.message : error);
  process.exit(1);
});
