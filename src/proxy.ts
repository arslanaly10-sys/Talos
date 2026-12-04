import { NextResponse, type NextRequest } from "next/server";

const locales = ["en", "ar"];

/** Redirects locale-less paths (e.g. "/") to /en or /ar based on the browser language. */
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  if (locales.some((l) => pathname === `/${l}` || pathname.startsWith(`/${l}/`))) return;
  const accept = request.headers.get("accept-language") ?? "";
  const locale = /^\s*ar\b/i.test(accept) ? "ar" : "en";
  request.nextUrl.pathname = `/${locale}${pathname === "/" ? "" : pathname}`;
  return NextResponse.redirect(request.nextUrl);
}

export const config = {
  matcher: ["/((?!_next|api|favicon.ico|.*\\..*).*)"],
};
