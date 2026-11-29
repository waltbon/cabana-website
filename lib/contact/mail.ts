import es from "@/messages/es.json";
import en from "@/messages/en.json";
import { siteConfig } from "@/site.config";
import { CONTACT_EMAIL, INTERES } from "./constants";

type Locale = "es" | "en";
const CONTACTO = { es: es.contacto, en: en.contacto };
const pick = (locale: string) => CONTACTO[locale === "en" ? "en" : "es"];

export const FIRMA_NOMBRE = "Walter Bonilla";

export function agendaUrl() {
  return process.env.NEXT_PUBLIC_DISCOVERY_CALENDAR_URL || `${siteConfig.site_domain}/contact`;
}

/** Replaces {name} placeholders; unknown ones are left as they are. */
export function fmt(text: string, vars: Record<string, string>) {
  return text.replace(/\{(\w+)\}/g, (m, k: string) => vars[k] ?? m);
}

export function interesLabel(interes: string, locale: Locale | string = "es") {
  const c = pick(locale);
  const i = (INTERES as readonly string[]).indexOf(interes);
  return c.paso1.interes.options[i] ?? interes;
}

const escapeHtml = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

function toHtml(line: string) {
  return escapeHtml(line).replace(
    /(https?:\/\/[^\s<]+)/g,
    '<a href="$1" style="color:#0000d3">$1</a>',
  );
}

interface Message {
  subject: string;
  preheader: string;
  paragraphs: string[];
  firma: string;
}

function render(m: Message) {
  const firmaLines = m.firma.replace(FIRMA_NOMBRE + " ", FIRMA_NOMBRE + "\n").split("\n");
  const text = [...m.paragraphs, firmaLines.join("\n")].join("\n\n");
  const html = `<!doctype html><html lang="es"><body style="margin:0;background:#ffffff">
<span style="display:none;max-height:0;overflow:hidden">${escapeHtml(m.preheader)}</span>
<div style="max-width:600px;margin:0 auto;padding:32px;font-family:Arial,Helvetica,sans-serif;font-size:16px;line-height:1.5;color:#0f172a">
<p style="font-size:20px;font-weight:700;margin:0 0 16px">Cabana Data</p>
${m.paragraphs.map((p) => `<p style="margin:0 0 16px">${toHtml(p)}</p>`).join("\n")}
<p style="margin:0;font-weight:600">${firmaLines.map(escapeHtml).join("<br>")}</p>
</div></body></html>`;
  return { subject: m.subject, text, html };
}

export function confirmationEmail(p: { nombre: string; interes: string; locale?: string }) {
  const c = pick(p.locale ?? "es");
  const vars = {
    nombre: p.nombre,
    interes: interesLabel(p.interes, p.locale),
    enlaceAgenda: agendaUrl(),
    firmaNombre: FIRMA_NOMBRE,
  };
  const b = c.correoConfirmacion.cuerpo;
  return render({
    subject: fmt(c.correoConfirmacion.asunto, vars),
    preheader: c.correoConfirmacion.preheader,
    paragraphs: [b[0], b[1], b[2], c.correoConfirmacion.plazo, b[3], b[4], b[5]].map((t) => fmt(t, vars)),
    firma: fmt(c.correoConfirmacion.firma, vars),
  });
}

export function preparationEmail(p: {
  locale?: string;
  nombre: string;
  fecha: string;
  hora: string;
  zona: string;
  enlaceVideollamada: string;
  enlaceCambio: string;
}) {
  const c = pick(p.locale ?? "es");
  const { locale: _locale, ...rest } = p;
  void _locale;
  const vars = { ...rest, firmaNombre: FIRMA_NOMBRE };
  return render({
    subject: fmt(c.correoPreparacion.asunto, vars),
    preheader: c.correoPreparacion.preheader,
    paragraphs: c.correoPreparacion.cuerpo.map((t) => fmt(t, vars)),
    firma: fmt(c.correoPreparacion.firma, vars),
  });
}

// ─── Mailgun ──────────────────────────────────────────────────────────────────

export async function sendMail(opts: {
  to: string;
  subject: string;
  text: string;
  html?: string;
  replyTo?: string;
  tag: string;
}) {
  const key = process.env.MAILGUN_API_KEY;
  const domain = process.env.MAILGUN_DOMAIN;
  if (!key || !domain) throw new Error("MAILGUN_API_KEY or MAILGUN_DOMAIN is not set");
  const base =
    (process.env.MAILGUN_REGION ?? "us").toLowerCase() === "eu"
      ? "https://api.eu.mailgun.net"
      : "https://api.mailgun.net";
  const from = process.env.MAIL_FROM ?? `${FIRMA_NOMBRE} <service@${domain}>`;

  const body = new FormData();
  body.set("from", from);
  body.set("to", opts.to);
  body.set("subject", opts.subject);
  body.set("text", opts.text);
  if (opts.html) body.set("html", opts.html);
  body.set("h:Reply-To", opts.replyTo ?? CONTACT_EMAIL);
  body.set("o:tag", opts.tag);
  body.set("o:tracking", "no");

  const res = await fetch(`${base}/v3/${domain}/messages`, {
    method: "POST",
    headers: { Authorization: `Basic ${Buffer.from(`api:${key}`).toString("base64")}` },
    body,
  });
  if (!res.ok) throw new Error(`Mailgun ${res.status}: ${await res.text()}`);
}

/** Internal notice for the team; not public copy. */
export function internalNotice(p: {
  nombre: string;
  correo: string;
  empresa: string;
  interes: string;
  mensaje?: string;
  correoPersonal: boolean;
  origen?: string;
  landing?: string;
  taskUrl: string;
}) {
  const text = [
    `Nuevo contacto: ${p.nombre} (${p.empresa})`,
    `Correo: ${p.correo}`,
    `Opción elegida: ${interesLabel(p.interes)}`,
    `Mensaje: ${p.mensaje ?? "-"}`,
    `Ruta sugerida: ${p.interes}`,
    `Fuera de perfil: no (se actualiza si responde el paso 2)`,
    `Correo personal: ${p.correoPersonal ? "sí" : "no"}`,
    `Origen: ${p.origen ?? "-"} | Aterrizaje: ${p.landing ?? "-"}`,
    `ClickUp: ${p.taskUrl}`,
  ].join("\n");
  return { subject: `Nuevo contacto: ${p.empresa} (${p.nombre})`, text };
}
