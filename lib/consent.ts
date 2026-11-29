"use client";

import {
  attributionFromRequest,
  encodeAttribution,
} from "@/lib/contact/attribution";
import { COOKIE_ATTRIBUTION } from "@/lib/contact/constants";

export const CONSENT_COOKIE = "cabana_consent";
export const CONSENT_EVENT = "cabana-consent";
const MAX_AGE = 60 * 60 * 24 * 180;

export type Consent = "granted" | "denied";

export function readConsent(): Consent | null {
  const m = document.cookie.match(new RegExp(`(?:^|;\\s*)${CONSENT_COOKIE}=(granted|denied)`));
  return (m?.[1] as Consent | undefined) ?? null;
}

/**
 * Saves the visitor's choice. Declining sets only the choice itself and removes
 * the attribution cookie; accepting also records where this visit came from.
 */
export function writeConsent(value: Consent) {
  document.cookie = `${CONSENT_COOKIE}=${value}; path=/; max-age=${MAX_AGE}; SameSite=Lax`;
  if (value === "denied") {
    document.cookie = `${COOKIE_ATTRIBUTION}=; path=/; max-age=0; SameSite=Lax`;
    // Analytics cookies left from visits before the banner existed.
    const host = window.location.hostname.split(".").slice(-2).join(".");
    for (const part of document.cookie.split(";")) {
      const name = part.split("=")[0].trim();
      if (!/^_ga/.test(name)) continue;
      document.cookie = `${name}=; path=/; max-age=0`;
      document.cookie = `${name}=; path=/; max-age=0; domain=.${host}`;
    }
  } else if (!document.cookie.includes(`${COOKIE_ATTRIBUTION}=`)) {
    const data = attributionFromRequest(new URL(window.location.href), document.referrer || null);
    document.cookie = `${COOKIE_ATTRIBUTION}=${encodeAttribution(data)}; path=/; max-age=${60 * 60 * 24 * 30}; SameSite=Lax`;
  }
  window.dispatchEvent(new CustomEvent(CONSENT_EVENT, { detail: value }));
}
