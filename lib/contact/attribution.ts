import { COOKIE_ATTRIBUTION } from "./constants";

export interface Attribution {
  landing?: string;
  referrer?: string;
  utm_source?: string;
  utm_medium?: string;
  utm_campaign?: string;
  utm_term?: string;
  utm_content?: string;
}

const UTM = [
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_term",
  "utm_content",
] as const;

const clip = (v: string | null | undefined, n = 200) =>
  v ? v.slice(0, n) : undefined;

/** First-visit attribution from a request (path, referrer and UTM). */
export function attributionFromRequest(url: URL, referer: string | null) {
  const data: Attribution = {
    landing: clip(url.pathname, 200),
    referrer: clip(referer, 300),
  };
  for (const key of UTM) data[key] = clip(url.searchParams.get(key));
  return data;
}

export function encodeAttribution(data: Attribution) {
  const compact = Object.fromEntries(
    Object.entries(data).filter(([, v]) => v),
  );
  return encodeURIComponent(JSON.stringify(compact));
}

export function decodeAttribution(value: string | undefined): Attribution {
  if (!value) return {};
  try {
    const raw = JSON.parse(decodeURIComponent(value)) as Record<string, unknown>;
    const out: Attribution = {};
    for (const key of ["landing", "referrer", ...UTM] as const) {
      const v = raw[key];
      if (typeof v === "string") out[key] = v.slice(0, 300);
    }
    return out;
  } catch {
    return {};
  }
}

export { COOKIE_ATTRIBUTION };
