import { after, NextRequest } from "next/server";
import { ZodError } from "zod";
import { COOKIE_ATTRIBUTION, CONTACT_EMAIL, MIN_FILL_SECONDS } from "@/lib/contact/constants";
import { decodeAttribution } from "@/lib/contact/attribution";
import { respond, localePrefix } from "@/lib/contact/http";
import { createLead } from "@/lib/contact/leads";
import {
  confirmationEmail,
  internalNotice,
  sendMail,
} from "@/lib/contact/mail";
import { clientIp, isRateLimited } from "@/lib/contact/rate-limit";
import { formToObject, isPersonalEmail, paso1Schema, parseOrigen } from "@/lib/contact/schema";
import { secondsSinceFormTime, signContactToken } from "@/lib/contact/token";

export const maxDuration = 30;

/**
 * POST /api/contact — step 1. Saves the contact, queues the emails and sends
 * the visitor to /contact/gracias with a signed cookie. Works as a plain form
 * post (303) and as fetch() (JSON).
 */
export async function POST(req: NextRequest) {
  const form = await req.formData();
  const raw = formToObject(form);
  const prefix = localePrefix(raw.locale);
  const next = `${prefix}/contact/gracias`;
  const back = (extra: string) => `${prefix}/contact?${extra}#formulario`;

  // Trap field and minimum fill time: bots get a silent "success".
  const elapsed = secondsSinceFormTime(raw.ts as string | undefined);
  if (raw.website || (elapsed !== null && elapsed < MIN_FILL_SECONDS)) {
    return respond(req, { body: { ok: true }, redirect: next });
  }
  if (elapsed === null || isRateLimited(clientIp(req.headers))) {
    return respond(req, {
      status: elapsed === null ? 400 : 429,
      body: { ok: false, general: true },
      redirect: back("e=general"),
    });
  }

  try {
    const data = paso1Schema.parse({ ...raw, marketing: raw.marketing === "on" || raw.marketing === "true" });
    const origen = parseOrigen(raw.origen);
    const attribution = decodeAttribution(req.cookies.get(COOKIE_ATTRIBUTION)?.value);

    const lead = await createLead(data, attribution, origen);

    after(async () => {
      const confirmation = confirmationEmail({
        nombre: data.nombre.split(" ")[0],
        interes: data.interes,
        locale: raw.locale as string | undefined,
      });
      const notice = internalNotice({
        ...data,
        correoPersonal: isPersonalEmail(data.correo),
        origen,
        landing: attribution.landing,
        taskUrl: lead.url,
      });
      const results = await Promise.allSettled([
        sendMail({ to: data.correo, ...confirmation, tag: "contacto-confirmacion" }),
        sendMail({
          to: process.env.CONTACT_NOTIFY_TO ?? CONTACT_EMAIL,
          ...notice,
          tag: "contacto-aviso-interno",
        }),
      ]);
      for (const r of results) {
        if (r.status === "rejected") console.error("Contact email failed", r.reason);
      }
    });

    const token = signContactToken({
      id: lead.id,
      n: data.nombre.split(" ")[0],
      i: data.interes,
    });
    return respond(req, { body: { ok: true }, redirect: next, token });
  } catch (error) {
    if (error instanceof ZodError) {
      const fields = [...new Set(error.issues.map((i) => String(i.path[0])))];
      return respond(req, {
        status: 400,
        body: { ok: false, fields },
        redirect: back(`e=${fields.join(".")}`),
      });
    }
    console.error("Contact step 1 failed", error);
    return respond(req, {
      status: 500,
      body: { ok: false, general: true },
      redirect: back("e=general"),
    });
  }
}
