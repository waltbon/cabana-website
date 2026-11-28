import type { Metadata } from "next";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { CircleCheck } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { localizedHref } from "@/lib/localized-paths";
import { COOKIE_CONTACT, PLANTA, TECNOLOGIA } from "@/lib/contact/constants";
import { getLeadEstado } from "@/lib/contact/leads";
import { agendaUrl } from "@/lib/contact/mail";
import { verifyContactToken } from "@/lib/contact/token";
import { CalendarEmbed } from "./_components/calendar-embed";
import { PreguntasForm, type PreguntasCopy } from "./_components/preguntas-form";

type Params = Promise<{ locale: string }>;

// Step 2 is never indexed or followed, and is not in the sitemap or robots.txt
// so the crawler can read the noindex.
export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "contacto.hero" });
  return { title: { absolute: t("eyebrow") }, robots: { index: false, follow: false } };
}

export default async function GraciasPage({
  params,
  searchParams,
}: {
  params: Params;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const prefix = locale === "en" ? "/en" : "";
  const token = verifyContactToken((await cookies()).get(COOKIE_CONTACT)?.value);
  if (!token) redirect(`${prefix}/contact`);

  const t = await getTranslations({ locale, namespace: "contacto" });
  const sp = await searchParams;
  const estado = await getLeadEstado(token.id).catch(() => undefined);
  const reservado = estado === "reservado";
  const calendar = agendaUrl();

  const techLabels = t.raw("paso2.tecnologia.options") as string[];
  const plantaLabels = t.raw("paso2.planta.options") as string[];
  const copy: PreguntasCopy = {
    title: t("paso2.preguntas.title"),
    cargo: t("paso2.cargo.label"),
    cargoPlaceholder: t("paso2.cargo.placeholder"),
    tecnologia: {
      label: t("paso2.tecnologia.label"),
      options: TECNOLOGIA.map((value, i) => ({ value, label: techLabels[i] })),
    },
    planta: {
      label: t("paso2.planta.label"),
      options: PLANTA.map((value, i) => ({ value, label: plantaLabels[i] })),
      aviso: t("paso2.planta.aviso"),
    },
    boton: t("paso2.preguntas.boton"),
    guardado: t("paso2.preguntas.guardado"),
  };

  return (
    <section className="bg-section-light">
      <div className="mx-auto flex max-w-[1280px] flex-col gap-6 px-4 py-6 sm:px-8 lg:gap-7 lg:px-20 lg:py-10">
        <header className="flex max-w-3xl flex-col gap-3">
          <div className="flex w-full max-w-xs flex-col gap-2">
            <p className="text-sm font-semibold text-primary">{t("paso2.progreso")}</p>
            <div className="flex gap-1.5" aria-hidden="true">
              <span className="h-1 flex-1 rounded-full bg-primary" />
              <span className="h-1 flex-1 rounded-full bg-primary" />
            </div>
          </div>
          <h1 className="!text-[32px] !font-bold !leading-[1.15] lg:!text-4xl">
            {t("paso2.title", { nombre: token.n })}
          </h1>
          <p className="text-base leading-relaxed text-muted-foreground lg:text-lg">
            {t("paso2.body")}
          </p>
        </header>

        <div className="grid items-start gap-6 lg:grid-cols-[1fr_480px] lg:gap-8">
          {reservado ? (
            <section className="flex flex-col items-start gap-4 rounded-xl border border-border bg-card p-8">
              <span className="flex size-12 items-center justify-center rounded-full bg-cabana-navy text-white">
                <CircleCheck aria-hidden="true" className="size-6" />
              </span>
              <h2 className="!text-2xl !font-semibold !leading-snug">{t("reservado.title")}</h2>
              <p className="text-base leading-relaxed text-muted-foreground">{t("reservado.body")}</p>
              <Link
                href={localizedHref("/como-trabajamos", locale)}
                className="font-semibold text-primary underline underline-offset-4"
              >
                {t("reservado.enlace")}
              </Link>
            </section>
          ) : (
            <CalendarEmbed
              url={calendar}
              title={t("paso2.calendario.title")}
              ayuda={t("paso2.calendario.ayuda")}
              cargando={t("paso2.calendario.cargando")}
              alternativa={t("paso2.calendario.alternativa")}
            />
          )}
          <PreguntasForm copy={copy} locale={locale} guardado={sp.guardado === "1"} />
        </div>
      </div>
    </section>
  );
}
