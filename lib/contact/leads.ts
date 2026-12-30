import { isPersonalEmail } from "./schema";
import type { Paso1, Paso2 } from "./schema";
import type { Attribution } from "./attribution";
import { CONSENT_VERSION } from "./constants";
import { siteConfig } from "@/site.config";

const BASE = "https://api.clickup.com/api/v2";

function credentials() {
  const apiKey = process.env.CLICKUP_API_KEY;
  const listId = process.env.CLICKUP_LIST_ID;
  if (!apiKey) throw new Error("CLICKUP_API_KEY is not set");
  if (!listId) throw new Error("CLICKUP_LIST_ID is not set");
  return { apiKey, listId };
}

async function clickup<T>(path: string, init?: RequestInit): Promise<T> {
  const { apiKey } = credentials();
  const res = await fetch(`${BASE}${path}`, {
    ...init,
    headers: {
      "Content-Type": "application/json",
      Authorization: apiKey,
      ...init?.headers,
    },
  });
  if (!res.ok) {
    const body = (await res.json().catch(() => ({}))) as { err?: string };
    throw new Error(`ClickUp ${res.status}: ${body.err ?? res.statusText}`);
  }
  return res.json() as Promise<T>;
}

// ─── Custom fields, resolved by name ──────────────────────────────────────────

interface FieldDef {
  id: string;
  name: string;
  type: string;
  type_config?: { options?: { id: string; name: string }[] };
}

let fieldCache: { at: number; fields: FieldDef[] } | null = null;

async function fields() {
  if (fieldCache && Date.now() - fieldCache.at < 10 * 60 * 1000) {
    return fieldCache.fields;
  }
  const { listId } = credentials();
  const data = await clickup<{ fields: FieldDef[] }>(`/list/${listId}/field`);
  fieldCache = { at: Date.now(), fields: data.fields };
  return data.fields;
}

type Value = string | boolean | number | undefined;

/** Maps field names to API values. Fields missing in ClickUp are skipped. */
async function toCustomFields(values: Record<string, Value>) {
  const defs = await fields();
  const out: { id: string; value: string | boolean | number }[] = [];
  for (const [name, raw] of Object.entries(values)) {
    if (raw === undefined || raw === "") continue;
    // Two fields can share a name (e.g. "Cargo" as dropdown and as text): use
    // the dropdown only when the value is one of its options.
    const same = defs.filter((f) => f.name.toLowerCase() === name.toLowerCase());
    const def =
      same.find((f) => f.type === "drop_down" && f.type_config?.options?.some((o) => o.name === raw)) ??
      same.find((f) => f.type !== "drop_down");
    if (!def) {
      console.warn(`ClickUp custom field not found: ${name}`);
      continue;
    }
    if (def.type === "drop_down") {
      const option = def.type_config?.options?.find((o) => o.name === raw);
      if (!option) {
        console.warn(`ClickUp option not found: ${name}=${String(raw)}`);
        continue;
      }
      out.push({ id: def.id, value: option.id });
    } else if (def.type === "url") {
      // ClickUp rejects anything that is not an absolute URL.
      const url = String(raw).startsWith("/") ? `${siteConfig.site_domain}${raw}` : String(raw);
      if (/^https?:\/\//.test(url)) out.push({ id: def.id, value: url });
    } else if (def.type === "date") {
      out.push({ id: def.id, value: new Date(String(raw)).getTime() });
    } else {
      out.push({ id: def.id, value: raw });
    }
  }
  return out;
}

async function setFields(taskId: string, values: Record<string, Value>) {
  const list = await toCustomFields(values);
  await Promise.all(
    list.map((f) =>
      clickup(`/task/${taskId}/field/${f.id}`, {
        method: "POST",
        body: JSON.stringify({ value: f.value }),
      }).catch((e) => console.warn("ClickUp field update failed", e)),
    ),
  );
}

// ─── Public API ───────────────────────────────────────────────────────────────

export interface Lead {
  id: string;
  url: string;
}

export function leadTags(p: { interes: string; correoPersonal: boolean }) {
  return [
    "website-lead",
    `interes-${p.interes}`,
    ...(p.correoPersonal ? ["correo-personal"] : []),
  ];
}

const SERVICIO_COMERCIAL: Record<string, string> = {
  "ruta-datos-ia": "Ruta de Datos e IA",
  "ai-first-move": "AI First Move",
  area: "Sin definir",
  otro: "Sin definir",
  // The ClickUp field has no option for the workshop yet; the tag and the
  // description carry the interest.
  "datos-con-rumbo": "Sin definir",
};

/** "Origen del Lead" (shared field): paid search, then blog, then plain form. */
export function origenDelLead(attribution: Attribution, origen: string | undefined) {
  if (
    attribution.utm_source?.toLowerCase() === "google" &&
    attribution.utm_medium?.toLowerCase() === "cpc"
  ) {
    return "Google Ads";
  }
  return origen ? "Blog" : "Formulario web";
}

export async function createLead(
  data: Paso1,
  attribution: Attribution,
  origen: string | undefined,
): Promise<Lead> {
  const { listId } = credentials();
  const correoPersonal = isPersonalEmail(data.correo);
  const description = [
    "## Contacto del sitio (paso 1)",
    "",
    `- **Nombre:** ${data.nombre}`,
    `- **Correo:** ${data.correo}`,
    `- **Empresa:** ${data.empresa}`,
    `- **Quiere resolver:** ${data.interes}`,
    data.mensaje ? `- **Mensaje:** ${data.mensaje}` : "",
    `- **Origen:** ${origen ?? "-"}`,
    `- **Página de aterrizaje:** ${attribution.landing ?? "-"}`,
    `- **Referrer:** ${attribution.referrer ?? "-"}`,
    `- **Ruta sugerida:** ${data.interes}`,
    `- **Correo personal:** ${correoPersonal ? "sí" : "no"}`,
  ]
    .filter(Boolean)
    .join("\n");

  const custom_fields = await toCustomFields({
    "Contacto principal": data.nombre,
    "Correo del contacto": data.correo,
    Empresa: data.empresa,
    "Interés": data.interes,
    Mensaje: data.mensaje,
    "Ruta sugerida": data.interes,
    "Correo personal": correoPersonal,
    "Estado del formulario": "nuevo",
    "Servicio Comercial": SERVICIO_COMERCIAL[data.interes],
    "Campaña Origen": attribution.utm_campaign || origen,
    "Aceptó aviso de privacidad": new Date().toISOString(),
    "Versión del aviso": CONSENT_VERSION,
    "Acepta contenido": data.marketing,
    "UTM source": attribution.utm_source,
    "UTM medium": attribution.utm_medium,
    "UTM campaign": attribution.utm_campaign,
    "UTM term": attribution.utm_term,
    "UTM content": attribution.utm_content,
    Origen: origen,
    "Origen del Lead": origenDelLead(attribution, origen),
    "Página de aterrizaje": attribution.landing,
    Referrer: attribution.referrer,
  });

  const create = (fields: typeof custom_fields) =>
    clickup<Lead>(`/list/${listId}/task`, {
      method: "POST",
      body: JSON.stringify({
        name: `${data.empresa} – ${data.nombre}`,
        markdown_description: description,
        tags: leadTags({ interes: data.interes, correoPersonal }),
        custom_fields: fields,
      }),
    });
  // A bad custom field must never lose the contact: retry without them (the
  // description above already carries every value).
  return create(custom_fields).catch((error) => {
    console.warn("ClickUp create with custom fields failed, retrying without", error);
    return create([]);
  });
}

export async function updatePaso2(taskId: string, data: Paso2) {
  await setFields(taskId, {
    Mensaje: data.mensaje,
    Cargo: data.cargo,
    "Tecnología": data.tecnologia,
    // Only an explicit yes is written: an empty box never undoes a previous one.
    "Acepta contenido": data.marketing || undefined,
    "Estado del formulario": "respondido",
  });
  await addComment(
    taskId,
    [
      "Respuestas del paso 2:",
      ...(data.mensaje ? [`- Mensaje: ${data.mensaje}`] : []),
      `- Cargo: ${data.cargo ?? "-"}`,
      `- Tecnología: ${data.tecnologia ?? "-"}`,
      `- Acepta contenido: ${data.marketing ? "sí" : "no"}`,
    ].join("\n"),
  );
}

export async function markReservado(taskId: string, when: string) {
  await setFields(taskId, { "Estado del formulario": "reservado" });
  await addComment(taskId, `Conversación reservada: ${when}`);
}

export function addComment(taskId: string, text: string) {
  return clickup(`/task/${taskId}/comment`, {
    method: "POST",
    body: JSON.stringify({ comment_text: text, notify_all: false }),
  });
}

/** Newest lead whose "Correo del contacto" matches (task names no longer carry the email). */
export async function findLeadByEmail(email: string) {
  const { listId } = credentials();
  const needle = email.toLowerCase();
  for (let page = 0; page < 5; page++) {
    const data = await clickup<{
      tasks: { id: string; name: string; custom_fields?: { name: string; value?: unknown }[] }[];
    }>(`/list/${listId}/task?page=${page}&order_by=created&reverse=true&include_closed=true`);
    const hit = data.tasks.find((t) =>
      t.custom_fields?.some(
        (f) => f.name.toLowerCase() === "correo del contacto" && String(f.value ?? "").toLowerCase() === needle,
      ),
    );
    if (hit) return hit;
    if (data.tasks.length < 100) break;
  }
  return null;
}

/** Current "Estado del formulario" option name of a contact (nuevo, respondido, reservado). */
export async function getLeadEstado(taskId: string) {
  const task = await clickup<{
    custom_fields?: {
      name: string;
      value?: number | string;
      type_config?: { options?: { name: string; orderindex: number }[] };
    }[];
  }>(`/task/${taskId}`);
  const field = task.custom_fields?.find((f) => f.name.toLowerCase() === "estado del formulario");
  return field?.type_config?.options?.find((o) => o.orderindex === Number(field.value))?.name;
}
