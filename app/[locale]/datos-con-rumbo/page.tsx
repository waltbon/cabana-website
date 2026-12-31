import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTranslations } from "next-intl/server";
import { CTASection } from "@/components/capacidades/cta-section";
import { localePath } from "@/components/capacidades/config";
import { GuideSection } from "@/components/service-guide/guide-section";
import { VideoSection } from "@/components/service-video/video-section";
import { breadcrumbList, faqPage } from "@/components/seo/page-schemas";
import { DATOS_CON_RUMBO_PATH as PATH, DATOS_CON_RUMBO_VISIBLE } from "@/lib/datos-con-rumbo";
import { siteConfig } from "@/site.config";
import { ClientTimeSection } from "./_components/client-time-section";
import { DeliverablesSection } from "./_components/deliverables-section";
import { EvidenceSection } from "./_components/evidence-section";
import { FaqSection, type FaqItem } from "./_components/faq-section";
import { HeroSection } from "./_components/hero-section";
import { MomentSection } from "./_components/moment-section";
import { NotForSection } from "./_components/not-for-section";
import { ProcessSection } from "./_components/process-section";

type Props = { params: Promise<{ locale: string }> };

/** Spanish only for now (SEO-024): /en redirects here in next.config.ts. */
function isAvailable(locale: string) {
  return DATOS_CON_RUMBO_VISIBLE && locale === "es";
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  if (!isAvailable(locale)) notFound();
  const t = await getTranslations({ locale, namespace: "datosConRumbo.meta" });
  const images = [
    { url: "/opengraph-image.jpeg", width: 1200, height: 630, alt: siteConfig.site_name },
  ];

  return {
    // The copy's title already ends in "| Cabana Data"; skip the layout template
    title: { absolute: t("title") },
    description: t("description"),
    alternates: {
      canonical: localePath(locale, PATH),
      languages: { es: PATH, "x-default": PATH },
    },
    openGraph: {
      title: t("ogTitle"),
      description: t("ogDescription"),
      url: `${siteConfig.site_domain}${localePath(locale, PATH)}`,
      siteName: siteConfig.site_name,
      locale: "es_CR",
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

export default async function DatosConRumboPage({ params }: Props) {
  const { locale } = await params;
  if (!isAvailable(locale)) notFound();
  const t = await getTranslations({ locale, namespace: "datosConRumbo" });
  const pageUrl = `${siteConfig.site_domain}${localePath(locale, PATH)}`;

  const schemas = [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      "@id": `${pageUrl}/#service`,
      name: t("hero.title"),
      serviceType: t("meta.serviceType"),
      description: t("meta.description"),
      provider: { "@id": `${siteConfig.site_domain}/#organization` },
      areaServed: ["Costa Rica", "Latinoamérica"],
      url: pageUrl,
    },
    faqPage(t.raw("faq.items") as FaqItem[]),
    breadcrumbList(locale, [
      { name: t("meta.breadcrumbHome"), path: "" },
      { name: t("hero.title"), path: PATH },
    ]),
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
      <HeroSection />
      <VideoSection video="datos-con-rumbo" />
      <MomentSection />
      <ProcessSection />
      <DeliverablesSection />
      <ClientTimeSection />
      <EvidenceSection />
      <NotForSection />
      <FaqSection />
      <GuideSection guide="datos-con-rumbo" />
      <CTASection
        namespace="datosConRumbo.cta"
        href="/contact?interes=datos-con-rumbo"
        guide="datos-con-rumbo"
      />
    </>
  );
}
