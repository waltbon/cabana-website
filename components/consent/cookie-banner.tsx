"use client";

import { useEffect, useState } from "react";
import { Link } from "@/i18n/navigation";
import { readConsent, writeConsent } from "@/lib/consent";

export interface CookieBannerCopy {
  texto: string;
  aceptar: string;
  rechazar: string;
  enlace: string;
}

const BUTTON =
  "inline-flex h-11 flex-1 items-center justify-center rounded-md border px-4 text-sm font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2";

/** Cookie notice (design: contacto/cookies/banner). Accept and Reject weigh the same. */
export function CookieBanner({ copy }: { copy: CookieBannerCopy }) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setOpen(readConsent() === null);
  }, []);

  useEffect(() => {
    if (open) document.documentElement.setAttribute("data-cookie-banner", "");
    else document.documentElement.removeAttribute("data-cookie-banner");
    return () => document.documentElement.removeAttribute("data-cookie-banner");
  }, [open]);

  if (!open) return null;

  const choose = (value: "granted" | "denied") => {
    writeConsent(value);
    setOpen(false);
  };

  return (
    <div
      role="dialog"
      aria-modal="false"
      aria-describedby="cookie-banner-text"
      className="fixed inset-x-3 bottom-3 z-[60] flex flex-col gap-4 rounded-xl border border-border bg-background p-5 shadow-lg sm:inset-x-auto sm:bottom-6 sm:left-6 sm:w-[440px]"
    >
      <p id="cookie-banner-text" className="text-sm leading-relaxed text-foreground">{copy.texto}</p>
      <div className="flex gap-3">
        <button
          type="button"
          onClick={() => choose("denied")}
          className={`${BUTTON} border-field-border bg-background text-foreground hover:bg-accent`}
        >
          {copy.rechazar}
        </button>
        <button
          type="button"
          onClick={() => choose("granted")}
          className={`${BUTTON} border-primary bg-primary text-primary-foreground hover:bg-primary/90`}
        >
          {copy.aceptar}
        </button>
      </div>
      <Link href="/privacidad" className="w-fit text-sm font-medium text-primary underline underline-offset-4">
        {copy.enlace}
      </Link>
    </div>
  );
}
