"use client";

import { useEffect, useState } from "react";
import Script from "next/script";
import { CONSENT_EVENT, readConsent, type Consent } from "@/lib/consent";

/**
 * GA4 loads by default with Consent Mode v2: storage is denied (no cookies,
 * cookieless pings, no ad signals) until the visitor accepts. Apollo, which
 * identifies visiting companies, loads only after they accept.
 */
export function ConsentScripts({ gaId }: { gaId?: string }) {
  const [consent, setConsent] = useState<Consent | null>(null);

  useEffect(() => {
    setConsent(readConsent());
    const onChange = (e: Event) => {
      const value = (e as CustomEvent<Consent>).detail;
      setConsent(value);
      window.gtag?.("consent", "update", {
        analytics_storage: value === "granted" ? "granted" : "denied",
      });
      // The first page_view went out cookieless (not shown in GA4 reports);
      // resend it so the visit that accepted is counted.
      if (value === "granted") window.gtag?.("event", "page_view");
    };
    window.addEventListener(CONSENT_EVENT, onChange);
    return () => window.removeEventListener(CONSENT_EVENT, onChange);
  }, []);

  return (
    <>
      {gaId && (
        <>
          <Script id="google-analytics-consent" strategy="afterInteractive">
            {`
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('consent', 'default', {
                analytics_storage: /(?:^|;\\s*)cabana_consent=granted/.test(document.cookie) ? 'granted' : 'denied',
                ad_storage: 'denied',
                ad_user_data: 'denied',
                ad_personalization: 'denied'
              });
            `}
          </Script>
          <Script src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`} strategy="afterInteractive" />
          <Script id="google-analytics" strategy="afterInteractive">
            {`
              gtag('js', new Date());
              gtag('config', '${gaId}', { allow_google_signals: false, allow_ad_personalization_signals: false });
            `}
          </Script>
        </>
      )}
      {consent === "granted" && (
        <Script id="apollo-tracking" strategy="afterInteractive">
          {`
            function initApollo(){var n=Math.random().toString(36).substring(7),o=document.createElement("script");
            o.src="https://assets.apollo.io/micro/website-tracker/tracker.iife.js?nocache="+n,o.async=!0,o.defer=!0,
            o.onload=function(){window.trackingFunctions.onLoad({appId:"6ae67a17e9fffe001cb5f37d"})},
            document.head.appendChild(o)}initApollo();
          `}
        </Script>
      )}
    </>
  );
}
