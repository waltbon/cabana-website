/** Same order as contacto.paso1.interes.options; the last one has only a Spanish label. */
export const INTERES = ["ruta-datos-ia", "ai-first-move", "area", "otro", "datos-con-rumbo"] as const;
export type Interes = (typeof INTERES)[number];

/** Retired values still found in old links and in forms opened before the change. */
export const INTERES_ALIASES: Record<string, Interes> = { "ruta-ia": "ruta-datos-ia" };

export const TECNOLOGIA = ["al-tanto", "no-involucrada", "sin-area"] as const;
export const ESTADO = ["nuevo", "respondido", "reservado"] as const;

/** Version of contacto.paso1.consentimiento.texto stored with each contact. */
export const CONSENT_VERSION = "2026-12-30-v2";

export const COOKIE_CONTACT = "cabana_contacto";
export const COOKIE_ATTRIBUTION = "cabana_origen";

export const MIN_FILL_SECONDS = 3;
export const RATE_LIMIT = { max: 5, windowMs: 10 * 60 * 1000 } as const;

/** Domains of personal mailboxes: only tagged, never blocked. */
export const PERSONAL_EMAIL_DOMAINS = new Set([
  "gmail.com",
  "googlemail.com",
  "hotmail.com",
  "hotmail.es",
  "outlook.com",
  "outlook.es",
  "live.com",
  "msn.com",
  "yahoo.com",
  "yahoo.es",
  "ymail.com",
  "icloud.com",
  "me.com",
  "aol.com",
  "proton.me",
  "protonmail.com",
]);

export const CONTACT_EMAIL = "service@cabanadata.com";
