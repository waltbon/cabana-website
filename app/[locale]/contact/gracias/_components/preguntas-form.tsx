"use client";

import { useState } from "react";
import { Check, CircleCheck } from "lucide-react";
import { track } from "@/lib/analytics";
import { cn } from "@/lib/utils";

export interface PreguntasCopy {
  title: string;
  mensaje: string;
  mensajePlaceholder: string;
  cargo: string;
  cargoPlaceholder: string;
  tecnologia: { label: string; options: { value: string; label: string }[] };
  marketing: string;
  boton: string;
  guardado: string;
}

function Pills({ name, label, options }: {
  name: string;
  label: string;
  options: { value: string; label: string }[];
}) {
  return (
    <fieldset className="flex flex-col gap-2">
      <legend className="mb-2 text-sm font-medium text-foreground">{label}</legend>
      <div className="flex flex-wrap gap-2">
        {options.map((o) => (
          <label key={o.value} className="relative cursor-pointer">
            <input type="radio" name={name} value={o.value} className="peer sr-only" />
            <span className="inline-flex h-11 items-center gap-2 rounded-full border border-field-border bg-background px-5 text-sm font-medium peer-checked:border-primary peer-checked:bg-primary peer-checked:text-primary-foreground peer-focus-visible:ring-2 peer-focus-visible:ring-ring peer-focus-visible:ring-offset-2 [&>svg]:hidden peer-checked:[&>svg]:block">
              <Check aria-hidden="true" className="size-4" />
              {o.label}
            </span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}

export function PreguntasForm({ copy, locale, guardado }: { copy: PreguntasCopy; locale: string; guardado: boolean }) {
  const [saved, setSaved] = useState(guardado);
  const [sending, setSending] = useState(false);

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSending(true);
    try {
      const res = await fetch("/api/contact/preguntas", {
        method: "POST",
        body: new FormData(event.currentTarget),
        headers: { Accept: "application/json" },
      });
      if (res.ok) {
        setSaved(true);
        track("contacto_paso2_guardado");
      }
    } finally {
      setSending(false);
    }
  }

  return (
    <form
      method="post" action="/api/contact/preguntas" onSubmit={onSubmit}
      className="flex flex-col gap-4 rounded-xl border border-border bg-background p-5 sm:p-7"
    >
      <input type="hidden" name="locale" value={locale} />
      <h2 className="!text-xl !font-semibold !leading-snug">{copy.title}</h2>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="g-mensaje" className="text-sm font-medium text-foreground">{copy.mensaje}</label>
        <textarea
          id="g-mensaje" name="mensaje" rows={3} maxLength={1500}
          placeholder={copy.mensajePlaceholder}
          className="w-full rounded-md border border-field-border bg-background px-3.5 py-3 text-base placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        />
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="g-cargo" className="text-sm font-medium text-foreground">{copy.cargo}</label>
        <input
          id="g-cargo" name="cargo" type="text" maxLength={120} autoComplete="organization-title"
          placeholder={copy.cargoPlaceholder}
          className="h-11 w-full rounded-md border border-field-border bg-background px-3.5 text-base placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        />
      </div>

      <Pills name="tecnologia" label={copy.tecnologia.label} options={copy.tecnologia.options} />

      <label className="flex min-h-11 cursor-pointer items-center gap-3 text-sm">
        <input type="checkbox" name="marketing" className="size-5 shrink-0 rounded-sm border-2 border-field-border accent-primary" />
        {copy.marketing}
      </label>

      {saved ? (
        <p role="status" className="flex items-start gap-3 rounded-md border border-border bg-section-light p-4 text-sm leading-relaxed">
          <CircleCheck aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-primary" />
          {copy.guardado}
        </p>
      ) : (
        <button
          type="submit" disabled={sending}
          className={cn(
            "inline-flex h-11 w-full items-center justify-center rounded-md border border-field-border bg-background text-sm font-medium hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
            sending && "opacity-60",
          )}
        >
          {copy.boton}
        </button>
      )}
    </form>
  );
}
