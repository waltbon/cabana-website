import { z } from "zod";
import {
  INTERES,
  INTERES_ALIASES,
  PERSONAL_EMAIL_DOMAINS,
  TECNOLOGIA,
} from "./constants";

/** Valid `?origen=` value: a-z, 0-9 and hyphen, up to 60 characters. */
export function parseOrigen(value: unknown): string | undefined {
  return typeof value === "string" && /^[a-z0-9-]{1,60}$/.test(value)
    ? value
    : undefined;
}

/** Current value for a retired one (`ruta-ia`); anything else is returned as is. */
function resolveInteres(value: unknown) {
  return typeof value === "string" && Object.hasOwn(INTERES_ALIASES, value)
    ? INTERES_ALIASES[value]
    : value;
}

/** Valid `?interes=` value; anything else is ignored. */
export function parseInteres(value: unknown) {
  const current = resolveInteres(value);
  return (INTERES as readonly string[]).includes(current as string)
    ? (current as (typeof INTERES)[number])
    : undefined;
}

export const paso1Schema = z.object({
  nombre: z.string().trim().min(2).max(120),
  correo: z.string().trim().toLowerCase().email().max(200),
  empresa: z.string().trim().min(2).max(160),
  interes: z.preprocess(resolveInteres, z.enum(INTERES)),
  mensaje: z.string().trim().max(1500).optional(),
  // Moved to step 2; still accepted from forms opened before the change.
  marketing: z.boolean().default(false),
});
export type Paso1 = z.infer<typeof paso1Schema>;

export const paso2Schema = z.object({
  // Asked in step 1; still accepted from pages opened before the change.
  mensaje: z.string().trim().max(1500).optional(),
  cargo: z.string().trim().max(120).optional(),
  tecnologia: z.enum(TECNOLOGIA).optional(),
  marketing: z.boolean().default(false),
});
export type Paso2 = z.infer<typeof paso2Schema>;

export function isPersonalEmail(email: string) {
  const domain = email.split("@")[1]?.toLowerCase() ?? "";
  return PERSONAL_EMAIL_DOMAINS.has(domain);
}

/** Empty strings from HTML forms become undefined. */
export function formToObject(form: FormData) {
  const out: Record<string, unknown> = {};
  for (const [key, value] of form.entries()) {
    if (typeof value !== "string") continue;
    out[key] = value === "" ? undefined : value;
  }
  return out;
}
