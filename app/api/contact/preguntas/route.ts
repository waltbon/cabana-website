import { NextRequest } from "next/server";
import { COOKIE_CONTACT } from "@/lib/contact/constants";
import { localePrefix, respond } from "@/lib/contact/http";
import { updatePaso2 } from "@/lib/contact/leads";
import { clientIp, isRateLimited } from "@/lib/contact/rate-limit";
import { formToObject, paso2Schema } from "@/lib/contact/schema";
import { verifyContactToken } from "@/lib/contact/token";

export const maxDuration = 30;

/** POST /api/contact/preguntas — step 2: optional answers for the same contact. */
export async function POST(req: NextRequest) {
  const raw = formToObject(await req.formData());
  const prefix = localePrefix(raw.locale);
  const token = verifyContactToken(req.cookies.get(COOKIE_CONTACT)?.value);
  if (!token) {
    return respond(req, { status: 401, body: { ok: false }, redirect: `${prefix}/contact` });
  }
  if (isRateLimited(`p2:${clientIp(req.headers)}`)) {
    return respond(req, { status: 429, body: { ok: false }, redirect: `${prefix}/contact/gracias` });
  }
  const parsed = paso2Schema.safeParse({ ...raw, marketing: raw.marketing === "on" || raw.marketing === "true" });
  if (!parsed.success) {
    return respond(req, { status: 400, body: { ok: false }, redirect: `${prefix}/contact/gracias` });
  }
  try {
    await updatePaso2(token.id, parsed.data);
  } catch (error) {
    console.error("Contact step 2 failed", error);
    return respond(req, { status: 500, body: { ok: false }, redirect: `${prefix}/contact/gracias` });
  }
  return respond(req, { body: { ok: true }, redirect: `${prefix}/contact/gracias?guardado=1` });
}
