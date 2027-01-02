import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { CONTACT_EMAIL, INTERES } from "@/lib/contact/constants";
import { fmt } from "@/lib/contact/mail";
import { parseInteres, parseOrigen } from "@/lib/contact/schema";
import { signFormTime } from "@/lib/contact/token";
import { DATOS_CON_RUMBO_VISIBLE } from "@/lib/datos-con-rumbo";
import { siteConfig } from "@/site.config";
import { ContactForm, type ContactFormCopy } from "./_components/contact-form";
import { DirectorInvite } from "./_components/director-invite";
import { TrustBlock } from "./_components/trust-block";
import { shareImages } from "@/lib/share-image";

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
      images: shareImages(locale),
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
  const tFooter = await getTranslations({ locale, namespace: "footer" });

  const first = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v);
  const interes = parseInteres(first(sp.interes));
  const origen = parseOrigen(first(sp.origen));
  const errorParam = (first(sp.e) ?? "").split(".");
  const initialErrors = FIELDS.filter((f) => errorParam.includes(f));
  const initialGeneral = errorParam.includes("general");

  const options = (t.raw("paso1.interes.options") as string[])
    .map((label, i) => ({ value: INTERES[i], label }))
    .filter(({ value }) => value !== "datos-con-rumbo" || DATOS_CON_RUMBO_VISIBLE)
    // "Otro tema" always closes the list
    .sort((a, b) => Number(a.value === "otro") - Number(b.value === "otro"));

  const copy: ContactFormCopy = {
    nombre: t("paso1.nombre.label"),
    correo: t("paso1.correo.label"),
    empresa: t("paso1.empresa.label"),
    interes: t("paso1.interes.label"),
    interesPlaceholder: t("paso1.interes.placeholder"),
    options,
    mensaje: t("paso1.mensaje.label"),
    mensajePlaceholder: t("paso1.mensaje.placeholder"),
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
        description: tFooter("tagline"),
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
        {/* Phone order: title, form, what the call gives, invitation */}
        <div className="mx-auto grid max-w-[1280px] gap-6 px-4 py-6 sm:px-8 lg:grid-cols-2 lg:grid-rows-[auto_auto_1fr] lg:gap-x-16 lg:gap-y-7 lg:px-20 lg:py-18">
          <div className="flex flex-col gap-4 lg:gap-5">
            <span className="w-fit rounded-full bg-cabana-green px-2.5 py-0.5 text-xs font-semibold text-secondary-foreground">
              {t("hero.eyebrow")}
            </span>
            <h1 className="!text-[32px] !font-bold !leading-[1.12] text-balance text-white lg:!text-[40px]">{t("hero.title")}</h1>
            <p className="max-w-110 text-base leading-relaxed text-slate-300 lg:text-lg">{t("hero.body")}</p>
          </div>
          <div className="lg:col-start-2 lg:row-span-3 lg:row-start-1 lg:self-center">
            <ContactForm
              copy={copy}
              locale={locale}
              ts={signFormTime()}
              interes={interes}
              origen={origen}
              initialErrors={[...initialErrors]}
              initialGeneral={initialGeneral}
            />
          </div>
          <TrustBlock title={t("confianza.title")} items={t.raw("confianza.items") as string[]} />
          <DirectorInvite
            quote={t("invitacion.frase")}
            name={t("invitacion.nombre")}
            role={t("invitacion.cargo")}
            photoAlt={t("invitacion.fotoAlt")}
          />
        </div>
      </section>
    </>
  );
}
