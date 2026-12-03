import { describe, expect, it } from "vitest";
import { parseIssueArgs, planIssue, type IssueCandidate } from "./issue-passwords";

const person = (over: Partial<IssueCandidate>): IssueCandidate => ({ id: "u1", email: "a@example.test", name: "A", role: "EMPLOYEE", isActive: true, hasPassword: false, ...over });

describe("parseIssueArgs", () => {
  it("means every active account without a password when nothing is given", () => {
    expect(parseIssueArgs([])).toEqual({ ok: true, role: null, email: null, replaceExisting: false, dryRun: false });
  });

  it("reads a role, an email, --replace-existing and --dry-run", () => {
    expect(parseIssueArgs(["--role", "IT_STAFF", "--dry-run"])).toEqual({ ok: true, role: "IT_STAFF", email: null, replaceExisting: false, dryRun: true });
    expect(parseIssueArgs(["--email", " Anon@Company.com ", "--replace-existing"])).toEqual({
      ok: true,
      role: null,
      email: "anon@company.com",
      replaceExisting: true,
      dryRun: false,
    });
  });

  it("refuses anything it does not know, so a typing mistake never widens what is changed", () => {
    expect(parseIssueArgs(["--all"]).ok).toBe(false);
    expect(parseIssueArgs(["--role", "BOSS"]).ok).toBe(false);
    expect(parseIssueArgs(["--role"]).ok).toBe(false);
    expect(parseIssueArgs(["--email", "not-an-email"]).ok).toBe(false);
  });
});

describe("planIssue", () => {
  const none = { role: null, email: null, replaceExisting: false };

  it("gives a temporary password to active accounts that have none", () => {
    const plan = planIssue([person({ id: "1" }), person({ id: "2", email: "b@example.test" })], none);
    expect(plan.issue.map((user) => user.id)).toEqual(["1", "2"]);
    expect(plan.skip).toEqual([]);
  });

  it("never touches an account that already has a password, so running it twice locks nobody out", () => {
    const plan = planIssue([person({ hasPassword: true })], none);
    expect(plan.issue).toEqual([]);
    expect(plan.skip[0].reason).toBe("already has a password");
  });

  it("replaces existing passwords only when asked to", () => {
    expect(planIssue([person({ hasPassword: true })], { ...none, replaceExisting: true }).issue).toHaveLength(1);
  });

  it("never gives one to a switched-off account, even with --replace-existing", () => {
    const plan = planIssue([person({ isActive: false, hasPassword: true })], { ...none, replaceExisting: true });
    expect(plan.issue).toEqual([]);
    expect(plan.skip[0].reason).toBe("switched off");
  });

  it("keeps to the role or the email that was named, and says nothing about the others", () => {
    const users = [person({ id: "1", role: "MANAGER" }), person({ id: "2", role: "IT_STAFF", email: "it@example.test" })];
    expect(planIssue(users, { ...none, role: "IT_STAFF" })).toEqual({ issue: [users[1]], skip: [] });
    expect(planIssue(users, { ...none, email: "it@example.test" }).issue).toEqual([users[1]]);
    expect(planIssue(users, { ...none, email: "nobody@example.test" })).toEqual({ issue: [], skip: [] });
  });
});
