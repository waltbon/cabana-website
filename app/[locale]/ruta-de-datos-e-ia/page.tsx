import { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { siteConfig } from "@/site.config";
import { HeroSection } from "./_components/hero-section";
import { MomentSection } from "./_components/moment-section";
import { SolutionSection } from "./_components/solution-section";
import { ExampleSection } from "./_components/example-section";
import { GuideSection } from "@/components/service-guide/guide-section";
import { VideoSection } from "@/components/service-video/video-section";
import { StickyCTA } from "@/components/service-guide/sticky-cta";
import { DeliverablesSection } from "./_components/deliverables-section";
import { ProcessSection } from "./_components/process-section";
import { ClientTimeSection } from "./_components/client-time-section";
import { EvidenceSection } from "./_components/evidence-section";
import { NotForSection } from "./_components/not-for-section";
import { FaqSection, type FaqItem } from "./_components/faq-section";
import { FinalCTASection } from "./_components/final-cta-section";

const PATH = "/ruta-de-datos-e-ia";
const ORGANIZATION_ID = `${siteConfig.site_domain}/#organization`;

function localePath(locale: string, path = "") {
  return locale === "es" ? path || "/" : `/${locale}${path}`;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "rutaDatosIa.meta" });
  const images = [
    { url: "/opengraph-image.jpeg", width: 1200, height: 630, alt: siteConfig.site_name },
  ];

  return {
    // The copy's title already ends in "| Cabana Data"; skip the layout template
    title: { absolute: t("title") },
    description: t("description"),
    alternates: {
      canonical: localePath(locale, PATH),
      languages: {
        es: localePath("es", PATH),
        en: localePath("en", PATH),
        "x-default": localePath("es", PATH),
      },
    },
    openGraph: {
      title: t("ogTitle"),
      description: t("ogDescription"),
      url: `${siteConfig.site_domain}${localePath(locale, PATH)}`,
      siteName: siteConfig.site_name,
      locale: locale === "es" ? "es_CR" : "en_US",
      type: "website",
      images,
    },
    twitter: {
      card: "summary_large_image",
      title: t("ogTitle"),
      description: t("ogDescription"),
      images: images.map((image) => image.url),
    },
  };
}

export default async function RutaDatosIaPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const [tMeta, tFaq, tCta] = await Promise.all([
    getTranslations({ locale, namespace: "rutaDatosIa.meta" }),
    getTranslations({ locale, namespace: "rutaDatosIa.faq" }),
    getTranslations({ locale, namespace: "rutaDatosIa.cta" }),
  ]);
  const faqItems = tFaq.raw("items") as FaqItem[];
  const homeUrl = `${siteConfig.site_domain}${localePath(locale)}`;
  const pageUrl = `${siteConfig.site_domain}${localePath(locale, PATH)}`;
  const webpageId = `${pageUrl}/#webpage`;
  const serviceId = `${pageUrl}/#service`;

  const schemas = [
    {
      "@context": "https://schema.org",
      "@type": "WebPage",
      "@id": webpageId,
      name: tMeta("title"),
      description: tMeta("description"),
      url: pageUrl,
      inLanguage: locale,
      isPartOf: { "@id": `${siteConfig.site_domain}/#website` },
      about: { "@id": serviceId },
      datePublished: "2026-03-30",
      dateModified: "2026-12-28",
      author: { "@type": "Person", name: "Walter Bonilla", worksFor: { "@id": ORGANIZATION_ID } },
    },
    {
      "@context": "https://schema.org",
      "@type": "Service",
      "@id": serviceId,
      name: "Ruta de Datos e IA",
      serviceType: tMeta("serviceType"),
      description: tMeta("description"),
      provider: { "@id": ORGANIZATION_ID },
      areaServed: ["Costa Rica", "Latinoamérica"],
      url: pageUrl,
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      isPartOf: { "@id": webpageId },
      mainEntity: faqItems.map((f) => ({
        "@type": "Question",
        name: f.question,
        acceptedAnswer: { "@type": "Answer", text: f.answer },
      })),
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: tMeta("breadcrumbHome"),
          item: homeUrl,
        },
        { "@type": "ListItem", position: 2, name: "Ruta de Datos e IA", item: pageUrl },
      ],
    },
  ];

  return (
    <>
      {schemas.map((schema) => (
        <script
          key={schema["@type"]}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}
      <div id="portada">
        <HeroSection />
      </div>
      <VideoSection video="ruta-datos-ia" hasStickyCta />
      <MomentSection />
      <SolutionSection />
      <DeliverablesSection />
      <ExampleSection />
      <GuideSection guide="ruta-datos-ia" />
      <ProcessSection />
      <ClientTimeSection />
      <EvidenceSection />
      <NotForSection />
      <FaqSection />
      <FinalCTASection />
      <StickyCTA guide="ruta-datos-ia" label={tCta("button")} />
    </>
  );
}
