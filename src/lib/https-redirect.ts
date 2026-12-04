// Where a request that reached us over plain http should be sent, or null to let it through. Pure module.
// The app itself has no TLS: https is terminated by the proxy in front (Cloudflare for srm.aidctech.net),
// which tells us the visitor's scheme in X-Forwarded-Proto. Next fills that header in for direct visits too,
// so the scheme alone cannot be trusted: only a visit addressed to the app's own https host (APP_URL) is
// redirected, and a direct visit on the LAN (http://<ip>:3000) keeps working.

/** The host the app is served on when APP_URL is https, else null (then nothing is ever redirected). */
export function canonicalHttpsHost(appUrl: string | undefined): string | null {
  if (!appUrl?.startsWith("https://")) return null;
  try {
    return new URL(appUrl).host.toLowerCase();
  } catch {
    return null;
  }
}

/** The https URL to redirect to when the visitor reached the app's https host over plain http, else null. */
export function httpsRedirectTarget(forwardedProto: string | null, host: string | null, canonicalHost: string | null, pathAndSearch: string): string | null {
  if (!canonicalHost || host?.trim().toLowerCase() !== canonicalHost) return null;
  const proto = forwardedProto?.split(",")[0]?.trim().toLowerCase();
  if (proto !== "http") return null;
  return `https://${canonicalHost}${pathAndSearch}`;
}
