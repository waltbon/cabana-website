import createMiddleware from "next-intl/middleware";
import { NextRequest, NextResponse } from "next/server";
import {
  attributionFromRequest,
  encodeAttribution,
} from "./lib/contact/attribution";
import { COOKIE_ATTRIBUTION } from "./lib/contact/constants";
import { routing } from "./i18n/routing";

const intlMiddleware = createMiddleware(routing);

// Spanish-only pages: /en/posts/<slug> 301s back to /posts/<slug>
// (next.config.ts), so browser-language detection must not send English
// visitors there or they loop between the two URLs.
const spanishOnlyMiddleware = createMiddleware({
  ...routing,
  localeDetection: false,
});
const SPANISH_ONLY = /^\/posts\/[^/]+\/?$/;

// Q22 (C): the language is never chosen from Accept-Language, only from the
// NEXT_LOCALE cookie, so every URL answers the same to crawlers and people.
// English-preferring visitors get a suggestion instead (LanguageSuggestion).
// The header is pinned to the default locale rather than removed: without it
// next-intl negotiates "en" and would set NEXT_LOCALE=es on every first visit.
function withoutAcceptLanguage(request: NextRequest) {
  const headers = new Headers(request.headers);
  headers.set("accept-language", routing.defaultLocale);
  return new NextRequest(request, { headers });
}

// First-visit attribution (landing page, referrer and UTM) is kept for 30 days
// in a first-party cookie, only after the visitor accepted cookies; the cookie
// banner (lib/consent.ts) sets it on the page where they accept.
function withAttribution(request: NextRequest, response: NextResponse | undefined) {
  const res = response ?? NextResponse.next();
  if (
    request.method === "GET" &&
    request.cookies.get("cabana_consent")?.value === "granted" &&
    !request.cookies.has(COOKIE_ATTRIBUTION)
  ) {
    res.cookies.set(
      COOKIE_ATTRIBUTION,
      encodeAttribution(
        attributionFromRequest(request.nextUrl, request.headers.get("referer")),
      ),
      { path: "/", maxAge: 60 * 60 * 24 * 30, sameSite: "lax" },
    );
  }
  return res;
}

export function proxy(request: NextRequest) {
  if (request.nextUrl.pathname.startsWith("/ruta-de-datos-e-ia")) {
    return withAttribution(request, undefined);
  }
  const intlRequest = withoutAcceptLanguage(request);
  if (SPANISH_ONLY.test(request.nextUrl.pathname)) {
    return withAttribution(request, spanishOnlyMiddleware(intlRequest));
  }
  return withAttribution(request, intlMiddleware(intlRequest));
}

export const config = {
  matcher: [
    // Match all pathnames except for
    // - api routes
    // - _next (Next.js internals)
    // - static files (with extensions)
    // - llms.txt files
    // - ruta-de-datos-e-ia (standalone landing page, outside next-intl routing)
    "/((?!api|_next|.*\\.[^/]+$|llms\\.txt|llms-full\\.txt|ruta-de-datos-e-ia).*)",
  ],
};
