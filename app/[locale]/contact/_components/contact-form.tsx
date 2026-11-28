"use client";

import { useRef, useState } from "react";
import { CircleAlert, LoaderCircle } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { track } from "@/lib/analytics";
import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

export interface ContactFormCopy {
  progreso: string;
  nombre: string;
  correo: string;
  correoAyuda: string;
  empresa: string;
  interes: string;
  options: { value: string; label: string }[];
  mensaje: string;
  mensajePlaceholder: string;
  marketing: string;
  boton: string;
  botonCargando: string;
  consentimiento: string;
  consentimientoEnlace: string;
  errors: { nombre: string; correo: string; empresa: string; interes: string };
  errorGeneral: string;
  errorAlternativa: string;
}

type FieldName = "nombre" | "correo" | "empresa" | "interes";

interface ContactFormProps {
  copy: ContactFormCopy;
  locale: string;
  ts: string;
  interes?: string;
  origen?: string;
  initialErrors: FieldName[];
  initialGeneral: boolean;
  /** Light trust block shown above the button on small screens. */
  trust: ReactNode;
}

const FIELD_CLASS =
  "h-11 w-full rounded-md border border-field-border bg-background px-3.5 text-base text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring aria-[invalid=true]:border-2 aria-[invalid=true]:border-error-text";

function FieldError({ id, children }: { id: string; children: ReactNode }) {
  return (
    <p id={id} role="alert" className="flex items-start gap-1.5 text-sm font-medium leading-snug text-error-text">
      <CircleAlert aria-hidden="true" className="mt-0.5 size-4 shrink-0" />
      {children}
    </p>
  );
}

export function ContactForm({
  copy,
  locale,
  ts,
  interes,
  origen,
  initialErrors,
  initialGeneral,
  trust,
}: ContactFormProps) {
  const [errors, setErrors] = useState<FieldName[]>(initialErrors);
  const [general, setGeneral] = useState(initialGeneral);
  const [sending, setSending] = useState(false);
  const started = useRef(false);

  const has = (f: FieldName) => errors.includes(f);

  function onFirstFocus() {
    if (started.current) return;
    started.current = true;
    track("contacto_inicio");
  }

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const bad: FieldName[] = [];
    if (String(data.get("nombre") ?? "").trim().length < 2) bad.push("nombre");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(data.get("correo") ?? "").trim())) bad.push("correo");
    if (String(data.get("empresa") ?? "").trim().length < 2) bad.push("empresa");
    if (!data.get("interes")) bad.push("interes");
    setErrors(bad);
    setGeneral(false);
    if (bad.length) {
      (form.querySelector(`[data-field="${bad[0]}"]`) as HTMLElement | null)?.focus();
      return;
    }
    setSending(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        body: data,
        headers: { Accept: "application/json" },
      });
      const json = (await res.json().catch(() => null)) as
        | { ok?: boolean; fields?: FieldName[]; redirect?: string }
        | null;
      if (json?.ok && json.redirect) {
        track("contacto_paso1_enviado", {
          interes: String(data.get("interes")),
          origen: origen ?? "directo",
        });
        window.location.assign(json.redirect);
        return;
      }
      if (json?.fields?.length) setErrors(json.fields);
      else setGeneral(true);
    } catch {
      setGeneral(true);
    }
    setSending(false);
  }

  const labelClass = "text-sm font-medium text-foreground";

  return (
    <form
      id="formulario"
      method="post"
      action="/api/contact"
      noValidate
      onSubmit={onSubmit}
      onFocusCapture={onFirstFocus}
      className="flex flex-col gap-3 rounded-xl bg-background p-5 sm:p-7"
    >
      <input type="hidden" name="locale" value={locale} />
      <input type="hidden" name="ts" value={ts} />
      {origen && <input type="hidden" name="origen" value={origen} />}
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <input type="text" name="website" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="flex flex-col gap-2">
        <p className="text-sm font-semibold text-primary">{copy.progreso}</p>
        <div className="flex gap-1.5" aria-hidden="true">
          <span className="h-1 flex-1 rounded-full bg-primary" />
          <span className="h-1 flex-1 rounded-full bg-border" />
        </div>
      </div>

      <div className="grid gap-3 sm:grid-cols-2 sm:gap-4">
        <div className="flex flex-col gap-1.5">
          <label htmlFor="c-nombre" className={labelClass}>{copy.nombre}</label>
          <input
            id="c-nombre" name="nombre" data-field="nombre" type="text" autoComplete="name"
            aria-invalid={has("nombre")} aria-describedby={has("nombre") ? "c-nombre-e" : undefined}
            className={FIELD_CLASS}
          />
          {has("nombre") && <FieldError id="c-nombre-e">{copy.errors.nombre}</FieldError>}
        </div>
        <div className="flex flex-col gap-1.5">
          <label htmlFor="c-empresa" className={labelClass}>{copy.empresa}</label>
          <input
            id="c-empresa" name="empresa" data-field="empresa" type="text" autoComplete="organization"
            aria-invalid={has("empresa")} aria-describedby={has("empresa") ? "c-empresa-e" : undefined}
            className={FIELD_CLASS}
          />
          {has("empresa") && <FieldError id="c-empresa-e">{copy.errors.empresa}</FieldError>}
        </div>
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="c-correo" className={labelClass}>{copy.correo}</label>
        <input
          id="c-correo" name="correo" data-field="correo" type="email" autoComplete="email"
          aria-invalid={has("correo")}
          aria-describedby={has("correo") ? "c-correo-h c-correo-e" : "c-correo-h"}
          className={FIELD_CLASS}
        />
        <p id="c-correo-h" className="text-sm text-muted-foreground">{copy.correoAyuda}</p>
        {has("correo") && <FieldError id="c-correo-e">{copy.errors.correo}</FieldError>}
      </div>

      <fieldset className="flex flex-col gap-2" aria-describedby={has("interes") ? "c-interes-e" : undefined}>
        <legend className={cn(labelClass, "mb-2")}>{copy.interes}</legend>
        <div className="grid gap-3 sm:grid-cols-2">
          {copy.options.map((o, i) => (
            <label key={o.value} className="relative block cursor-pointer">
              <input
                type="radio" name="interes" value={o.value} defaultChecked={interes === o.value}
                data-field={i === 0 ? "interes" : undefined}
                className="peer sr-only"
              />
              <span className="flex min-h-14 items-center gap-3 rounded-md border border-field-border bg-background px-4 py-3 text-sm font-medium leading-snug peer-checked:border-2 peer-checked:border-primary peer-checked:bg-section-light peer-focus-visible:ring-2 peer-focus-visible:ring-ring">
                <span aria-hidden="true" className="flex size-5 shrink-0 items-center justify-center rounded-full border-2 border-field-border">
                  <span className="hidden size-2.5 rounded-full bg-primary [label:has(:checked)_&]:block" />
                </span>
                {o.label}
              </span>
            </label>
          ))}
        </div>
        {has("interes") && <FieldError id="c-interes-e">{copy.errors.interes}</FieldError>}
      </fieldset>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="c-mensaje" className={labelClass}>{copy.mensaje}</label>
        <textarea
          id="c-mensaje" name="mensaje" rows={2} maxLength={1500}
          placeholder={copy.mensajePlaceholder}
          className={cn(FIELD_CLASS, "h-auto min-h-16 py-3")}
        />
      </div>

      <label className="flex min-h-11 cursor-pointer items-center gap-3 text-sm">
        <input type="checkbox" name="marketing" className="size-5 shrink-0 rounded-sm border-2 border-field-border accent-primary" />
        {copy.marketing}
      </label>

      <div className="lg:hidden">{trust}</div>

      {general && (
        <p role="alert" className="flex items-start gap-3 rounded-md border border-error-text bg-error-bg p-4 text-sm font-medium leading-relaxed text-error-text">
          <CircleAlert aria-hidden="true" className="mt-0.5 size-5 shrink-0" />
          <span>{copy.errorGeneral} {copy.errorAlternativa}</span>
        </p>
      )}

      <button
        type="submit" disabled={sending} aria-busy={sending}
        className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-md bg-primary px-6 text-base font-semibold text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-cabana-dark focus-visible:ring-offset-2 disabled:bg-secondary disabled:text-muted-foreground"
      >
        {sending && <LoaderCircle aria-hidden="true" className="size-[18px] animate-spin" />}
        {sending ? copy.botonCargando : copy.boton}
      </button>

      <p className="text-sm leading-relaxed text-muted-foreground">{copy.consentimiento}</p>
      <Link href="/privacidad" className="w-fit text-sm font-medium text-primary underline-offset-4 hover:underline">
        {copy.consentimientoEnlace}
      </Link>
    </form>
  );
}
