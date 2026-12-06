import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

function isTokenExpired(token: string): boolean {
  if (token === "expired") return true;
  if (token.startsWith("exp:")) {
    const expiry = Number(token.slice(4));
    return Number.isNaN(expiry) || expiry < Date.now();
  }
  return false;
}

function generateNewToken(): string {
  const futureExpiry = Date.now() + 60 * 60 * 1000;
  return `valid:${futureExpiry}`;
}

export function middleware(request: NextRequest) {
  const { pathname, searchParams } = request.nextUrl;

  // 1. Add pageNo=0 if request to /items has no query parameters (or lacks pageNo)
  if (pathname.startsWith("/items") && !searchParams.has("pageNo")) {
    const url = request.nextUrl.clone();
    url.searchParams.set("pageNo", "0");
    return NextResponse.redirect(url);
  }

  // 2 & 3. Protect /dashboard: redirect if no token; refresh if token is expired
  if (pathname.startsWith("/dashboard")) {
    const token =
      request.cookies.get("auth_token")?.value ||
      request.headers.get("authorization")?.replace(/^Bearer\s+/i, "") ||
      searchParams.get("token");

    if (!token) {
      const loginUrl = new URL("/login", request.url);
      loginUrl.searchParams.set("reason", "missing_token");
      return NextResponse.redirect(loginUrl);
    }

    if (isTokenExpired(token)) {
      const newToken = generateNewToken();
      const response = NextResponse.next();
      response.cookies.set("auth_token", newToken, {
        httpOnly: false,
        path: "/",
      });
      response.headers.set("x-new-token", newToken);
      response.headers.set("x-token-refreshed", "true");
      return response;
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/items/:path*", "/dashboard/:path*"],
};
