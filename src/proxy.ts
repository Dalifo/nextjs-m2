import { getToken } from "next-auth/jwt";
import { NextResponse, type NextRequest } from "next/server";
import {
  AB_PREFETCH_COOKIE,
  type AbPrefetchVariant,
  ADMIN_EDIT_INDEX_PATH,
  ADMIN_PRODUCTS_PATH,
  isAbPrefetchVariant,
} from "@/features/auth/constants";
import { getLocaleFromAcceptLanguage, LOCALE_COOKIE } from "@/i18n/config";

function isAdminEditPath(pathname: string) {
  return (
    pathname === ADMIN_EDIT_INDEX_PATH ||
    (pathname.startsWith(`${ADMIN_PRODUCTS_PATH}/`) &&
      pathname.endsWith("/edit"))
  );
}

function getForcedVariant(request: NextRequest): AbPrefetchVariant | null {
  const forcedVariant = request.nextUrl.searchParams.get("ab_prefetch");

  return isAbPrefetchVariant(forcedVariant) ? forcedVariant : null;
}

function getVariant(request: NextRequest): AbPrefetchVariant {
  const forcedVariant = getForcedVariant(request);

  if (forcedVariant) {
    return forcedVariant;
  }

  const cookieVariant = request.cookies.get(AB_PREFETCH_COOKIE)?.value;

  if (isAbPrefetchVariant(cookieVariant)) {
    return cookieVariant;
  }

  return Math.random() < 0.5 ? "A" : "B";
}

function setAbCookie(
  request: NextRequest,
  response: NextResponse,
  variant: AbPrefetchVariant,
) {
  response.cookies.set(AB_PREFETCH_COOKIE, variant, {
    httpOnly: false,
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24 * 30,
    secure: request.nextUrl.protocol === "https:",
  });
}

function setLocaleCookieIfMissing(request: NextRequest, response: NextResponse) {
  if (request.cookies.has(LOCALE_COOKIE)) {
    return;
  }

  const locale = getLocaleFromAcceptLanguage(
    request.headers.get("accept-language"),
  );

  response.cookies.set(LOCALE_COOKIE, locale, {
    httpOnly: false,
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24 * 365,
    secure: request.nextUrl.protocol === "https:",
  });
}

export async function proxy(request: NextRequest) {
  const variant = getVariant(request);

  if (isAdminEditPath(request.nextUrl.pathname)) {
    const token = await getToken({
      req: request,
      secret: process.env.AUTH_SECRET,
    });

    if (token?.role !== "ADMIN") {
      const loginUrl = new URL("/login", request.url);
      loginUrl.searchParams.set(
        "callbackUrl",
        `${request.nextUrl.pathname}${request.nextUrl.search}`,
      );

      const response = NextResponse.redirect(loginUrl);
      setAbCookie(request, response, variant);
      setLocaleCookieIfMissing(request, response);

      return response;
    }
  }

  const response = NextResponse.next();
  setAbCookie(request, response, variant);
  setLocaleCookieIfMissing(request, response);

  return response;
}

export const config = {
  matcher: [
    "/((?!api|_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp|ico|css|js|map|txt|xml)$).*)",
  ],
};
