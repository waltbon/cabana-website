import { NextRequest, NextResponse } from "next/server";
import { COOKIE_CONTACT } from "./constants";
import { TOKEN_TTL_SECONDS } from "./token";

export const wantsJson = (req: NextRequest) =>
  (req.headers.get("accept") ?? "").includes("application/json");

export function localePrefix(locale: unknown) {
  return locale === "en" ? "/en" : "";
}

/** JSON for fetch(), a 303 redirect for plain form posts (no JavaScript). */
export function respond(
  req: NextRequest,
  opts: { status?: number; body: Record<string, unknown>; redirect: string; token?: string },
) {
  const res = wantsJson(req)
    ? NextResponse.json({ ...opts.body, redirect: opts.redirect }, { status: opts.status ?? 200 })
    : NextResponse.redirect(new URL(opts.redirect, req.url), 303);
  if (opts.token) {
    res.cookies.set(COOKIE_CONTACT, opts.token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      maxAge: TOKEN_TTL_SECONDS,
    });
  }
  return res;
}
