/** Where a sign-in lands when nothing asked for a particular page: the portal, where the person picks a system. */
export const AFTER_LOGIN = "/portal";

/**
 * Returns `value` only if it is a same-origin relative path, otherwise the portal.
 * Prevents open redirects through the `next` parameter after login.
 */
export function safeNext(value: string | null | undefined): string {
  if (!value || !value.startsWith("/")) return AFTER_LOGIN;
  // "//host" and "/\host" are treated as protocol-relative URLs by browsers.
  if (value.startsWith("//") || value.startsWith("/\\")) return AFTER_LOGIN;
  if (/[\r\n]/.test(value)) return AFTER_LOGIN;
  return value;
}
