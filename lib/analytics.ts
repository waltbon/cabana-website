"use client";

type Params = Record<string, string | number | boolean | undefined>;

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

/** True unless the visitor has declined analytics (cookie `cabana_consent=denied`). */
function analyticsAllowed() {
  return !/(?:^|;\s*)cabana_consent=denied/.test(document.cookie);
}

/**
 * Sends a GA4 event. Never pass names, emails or companies: only the allowed
 * parameters of each event (see docs/contact/EVENTOS.md).
 */
export function track(event: string, params?: Params) {
  if (typeof window === "undefined" || !window.gtag || !analyticsAllowed()) return;
  window.gtag("event", event, params);
}
