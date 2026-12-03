/** The first message for each field of a failed zod parse, keyed by field name. */
export function firstIssuePerField(error: { issues: { path: PropertyKey[]; message: string }[] }): Record<string, string> {
  const out: Record<string, string> = {};
  for (const issue of error.issues) {
    const key = String(issue.path[0] ?? "form");
    if (!(key in out)) out[key] = issue.message;
  }
  return out;
}

/** Result returned by server actions used with useActionState. */
export type ActionState =
  | {
      ok?: boolean;
      /** A note on a success, for example how many of the ticked requests were approved and how many skipped. */
      info?: string;
      error?: string;
      fieldErrors?: Record<string, string>;
      /** Sign-in only: the account is locked until this moment (ISO), so the form can count down and keep its button off. */
      lockedUntil?: string;
      /**
       * Password reset by an administrator only: the temporary password the system just made, sent to that
       * administrator's browser once so it can be copied. It is stored nowhere but as a hash.
       */
      temporaryPassword?: string;
    }
  | undefined;
