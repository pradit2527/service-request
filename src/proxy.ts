import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { canonicalHttpsHost, httpsRedirectTarget } from "@/lib/https-redirect";
import { SESSION_COOKIE, verifySessionToken } from "@/lib/jwt";

// Optimistic check only: redirects visitors without a valid session cookie to /login.
// Real authorization happens in the data access layer (src/lib/dal.ts) and in every server action.
export async function proxy(request: NextRequest) {
  // A visit that came over plain http through the TLS proxy goes to https first, so no password rides http.
  const target = request.nextUrl.pathname + request.nextUrl.search;
  const https = httpsRedirectTarget(request.headers.get("x-forwarded-proto"), request.headers.get("host"), canonicalHttpsHost(process.env.APP_URL), target);
  if (https) return NextResponse.redirect(https, 308);

  // The login page and the OAuth endpoints are open to everyone; they only needed the https redirect above.
  if (request.nextUrl.pathname === "/login" || request.nextUrl.pathname.startsWith("/api/auth")) return NextResponse.next();

  const session = await verifySessionToken(request.cookies.get(SESSION_COOKIE)?.value);
  if (session) return NextResponse.next();

  const login = new URL("/login", request.url);
  if (target !== "/") login.searchParams.set("next", target);
  return NextResponse.redirect(login);
}

export const config = {
  // Everything except static assets, so the https redirect also covers the login page and the OAuth endpoints.
  // public/brand holds the logo, which the login page (and Next's image optimizer, which sends no cookies) must reach.
  matcher: ["/((?!_next/static|_next/image|favicon.ico|brand/).*)"],
};
