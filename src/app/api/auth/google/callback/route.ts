import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { isAllowedAccount, appUrl } from "@/lib/env";
import { completeSignIn } from "@/lib/google";
import { OAUTH_COOKIE, SESSION_COOKIE, verifyOAuthState } from "@/lib/jwt";
import { openSession, requestDevice, sessionCookieOptions } from "@/lib/session";
import { notifySecurity } from "@/lib/notify";
import { signInGoogleUser } from "@/lib/users";

export async function GET(request: NextRequest) {
  const redirectTo = (path: string) => {
    const response = NextResponse.redirect(new URL(path, appUrl()));
    response.cookies.delete({ name: OAUTH_COOKIE, path: "/api/auth" });
    return response;
  };
  const fail = (code: string) => redirectTo(`/login?error=${code}`);

  const params = request.nextUrl.searchParams;
  if (params.get("error")) return fail("denied");

  const code = params.get("code");
  const state = params.get("state");
  const saved = await verifyOAuthState(request.cookies.get(OAUTH_COOKIE)?.value);
  if (!code || !state || !saved || saved.state !== state) return fail("state");

  let profile;
  try {
    profile = await completeSignIn({ code, verifier: saved.verifier, nonce: saved.nonce });
  } catch (error) {
    console.error("Google sign-in failed", error);
    return fail("google");
  }

  // A registered user signs in from any domain; an unregistered one only when the account is allowed.
  const result = await signInGoogleUser(profile, { domainAllowed: isAllowedAccount(profile.email, profile.hostedDomain) });
  if (!result.ok) return fail(result.reason);

  const response = redirectTo(saved.next);
  const session = await openSession(result.userId);
  response.cookies.set(SESSION_COOKIE, session.token, sessionCookieOptions(session.maxAgeSeconds));
  await notifySecurity(result.userId, "login_success", await requestDevice());
  return response;
}
