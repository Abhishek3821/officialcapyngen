import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { ADMIN_COOKIE, verifySessionToken } from "./app/admin/_lib/session";

// Guard both the public admin URLs and their internal rewrite destinations.
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const loggedIn = verifySessionToken(request.cookies.get(ADMIN_COOKIE)?.value);
  const onLogin = pathname === "/admin-login" || pathname === "/admin/login";

  if (!loggedIn && !onLogin) return NextResponse.redirect(new URL("/admin-login", request.url));
  if (loggedIn && onLogin) return NextResponse.redirect(new URL("/admin-dashboard", request.url));
  return NextResponse.next();
}

export const config = {
  matcher: ["/admin", "/admin/:path*", "/admin-login", "/admin-dashboard", "/admin-blogs", "/admin-careers", "/admin-reports"],
};
