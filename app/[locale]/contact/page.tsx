import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { CONTACT_EMAIL, INTERES } from "@/lib/contact/constants";
import { fmt } from "@/lib/contact/mail";
import { parseInteres, parseOrigen } from "@/lib/contact/schema";
import { signFormTime } from "@/lib/contact/token";
import { siteConfig } from "@/site.config";
import { ContactForm, type ContactFormCopy } from "./_components/contact-form";
import { TrustBlock } from "./_components/trust-block";

type Params = Promise<{ locale: string }>;
type SearchParams = Promise<Record<string, string | string[] | undefined>>;

const FIELDS = ["nombre", "correo", "empresa", "interes"] as const;

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "contacto.meta" });
  const path = locale === "es" ? "/contact" : `/${locale}/contact`;
  return {
    title: { absolute: t("title") },
    description: t("description"),
    // Parameterised URLs (?interes=, ?origen=) all point here.
    alternates: {
      canonical: path,
      languages: { es: "/contact", en: "/en/contact", "x-default": "/contact" },
    },
    robots: { index: true, follow: true },
    openGraph: {
      title: t("ogTitle"),
      description: t("ogDescription"),
      url: `${siteConfig.site_domain}${path}`,
    },
  };
}

export default async function ContactPage({
  params,
  searchParams,
}: {
  params: Params;
  searchParams: SearchParams;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const sp = await searchParams;
  const t = await getTranslations({ locale, namespace: "contacto" });
  const nav = await getTranslations({ locale, namespace: "nav" });

  const first = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v);
  const interes = parseInteres(first(sp.interes));
  const origen = parseOrigen(first(sp.origen));
  const errorParam = (first(sp.e) ?? "").split(".");
  const initialErrors = FIELDS.filter((f) => errorParam.includes(f));
  const initialGeneral = errorParam.includes("general");

  const items = t.raw("confianza.items") as string[];
  const trustItems = [items[0], items[1], t("confianza.plazo"), items[2], items[3]];
  const options = (t.raw("paso1.interes.options") as string[]).map((label, i) => ({
    value: INTERES[i],
    label,
  }));

  const copy: ContactFormCopy = {
    progreso: t("paso1.progreso"),
    nombre: t("paso1.nombre.label"),
    correo: t("paso1.correo.label"),
    correoAyuda: t("paso1.correo.ayuda"),
    empresa: t("paso1.empresa.label"),
    interes: t("paso1.interes.label"),
    options,
    mensaje: t("paso1.mensaje.label"),
    mensajePlaceholder: t("paso1.mensaje.placeholder"),
    marketing: t("paso1.marketing.label"),
    boton: t("paso1.boton.normal"),
    botonCargando: t("paso1.boton.cargando"),
    consentimiento: t("paso1.consentimiento.texto"),
    consentimientoEnlace: t("paso1.consentimiento.enlace"),
    errors: {
      nombre: t("error.nombre"),
      correo: t("error.correo"),
      empresa: t("error.empresa"),
      interes: t("error.interes"),
    },
    errorGeneral: t("error.general"),
    errorAlternativa: fmt(t.raw("error.alternativa") as string, { correoContacto: CONTACT_EMAIL }),
  };

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "ContactPage",
      name: t("meta.title"),
      description: t("meta.description"),
      url: `${siteConfig.site_domain}${locale === "en" ? "/en" : ""}/contact`,
      inLanguage: locale === "en" ? "en" : "es-CR",
      isPartOf: { "@type": "WebSite", name: siteConfig.site_name, url: siteConfig.site_domain },
      about: {
        "@type": "Organization",
        name: siteConfig.site_name,
        url: siteConfig.site_domain,
        description:
          locale === "en"
            ? "Cabana Data is an AI consultancy in Costa Rica that takes AI to production with a method"
            : "Cabana Data es una consultoría de IA en Costa Rica que lleva la IA a producción con método",
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: nav("home"), item: siteConfig.site_domain },
        { "@type": "ListItem", position: 2, name: t("hero.eyebrow"), item: `${siteConfig.site_domain}/contact` },
      ],
    },
  ];

  return (
    <>
      {jsonLd.map((data, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />
      ))}
      <section className="bg-cabana-dark">
        <div className="mx-auto grid max-w-[1280px] gap-6 px-4 py-6 sm:px-8 lg:grid-cols-[440px_1fr] lg:gap-16 lg:px-20 lg:py-8">
          <div className="flex flex-col gap-4 lg:gap-6">
            <span className="w-fit rounded-full bg-cabana-green px-2.5 py-0.5 text-xs font-semibold text-secondary-foreground">
              {t("hero.eyebrow")}
            </span>
            <h1 className="!text-[32px] !font-bold !leading-[1.15] text-white lg:!text-4xl">{t("hero.title")}</h1>
            <p className="text-base leading-relaxed text-slate-300 lg:text-lg">{t("hero.body")}</p>
            <TrustBlock
              tone="dark"
              title={t("confianza.title")}
              items={trustItems}
              className="hidden lg:flex"
            />
          </div>
          <ContactForm
            copy={copy}
            locale={locale}
            ts={signFormTime()}
            interes={interes}
            origen={origen}
            initialErrors={[...initialErrors]}
            initialGeneral={initialGeneral}
            trust={<TrustBlock tone="light" title={t("confianza.title")} items={trustItems} />}
          />
        </div>
      </section>
    </>
  );
}
