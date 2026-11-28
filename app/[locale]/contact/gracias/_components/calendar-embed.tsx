"use client";

import { useState } from "react";
import { LoaderCircle } from "lucide-react";

interface CalendarEmbedProps {
  url: string;
  title: string;
  ayuda: string;
  cargando: string;
  alternativa: string;
}

/**
 * Third-party scheduling embed. It only exists on step 2, loads lazily and
 * reserves its space so the page does not shift (CLS).
 */
export function CalendarEmbed({ url, title, ayuda, cargando, alternativa }: CalendarEmbedProps) {
  const [loaded, setLoaded] = useState(false);
  return (
    <section
      aria-labelledby="calendario-title"
      className="flex flex-col gap-4 rounded-xl border border-border bg-card p-5 sm:p-6"
    >
      <h2 id="calendario-title" className="!text-2xl !font-semibold !leading-snug">{title}</h2>
      <p className="text-sm leading-relaxed text-muted-foreground">{ayuda}</p>
      <div className="relative h-[560px] overflow-hidden rounded-md border border-border bg-section-light">
        {!loaded && (
          <p
            role="status"
            className="absolute inset-0 flex flex-col items-center justify-center gap-3 text-sm font-medium text-muted-foreground"
          >
            <LoaderCircle aria-hidden="true" className="size-7 animate-spin text-primary" />
            {cargando}
          </p>
        )}
        <iframe
          src={url}
          title={title}
          loading="lazy"
          onLoad={() => setLoaded(true)}
          className="absolute inset-0 size-full border-0"
        />
      </div>
      <a
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        className="w-fit text-sm font-medium text-primary underline underline-offset-4"
      >
        {alternativa}
      </a>
    </section>
  );
}
