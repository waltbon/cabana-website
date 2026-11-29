"use client";

type Params = Record<string, string | number | boolean | undefined>;

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

/**
 * Sends a GA4 event. Consent Mode decides whether cookies are used. Never pass names, emails or companies: only the allowed
 * parameters of each event (see docs/contact/EVENTOS.md).
 */
export function track(event: string, params?: Params) {
  if (typeof window === "undefined" || !window.gtag) return;
  window.gtag("event", event, params);
}
