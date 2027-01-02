import { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { siteConfig } from "@/site.config";
import { GuideSection } from "@/components/service-guide/guide-section";
import { StickyCTA } from "@/components/service-guide/sticky-cta";
import { VideoSection } from "@/components/service-video/video-section";
import { HeroSection } from "./_components/hero-section";
import { MomentSection } from "./_components/moment-section";
import { SolutionSection } from "./_components/solution-section";
import { DeliverablesSection } from "./_components/deliverables-section";
import { ProcessSection } from "./_components/process-section";
import { FaqSection, type FaqItem } from "./_components/faq-section";
import { FinalCTASection } from "./_components/final-cta-section";
import { shareImages } from "@/lib/share-image";

const PATH = "/ai-first-move";

function localePath(locale: string, path = "") {
  return locale === "es" ? path || "/" : `/${locale}${path}`;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "aiFirstMove.meta" });
  const url = `${siteConfig.site_domain}${localePath(locale, PATH)}`;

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
      images: shareImages(locale),
      title: t("ogTitle"),
      description: t("ogDescription"),
      url,
    },
    twitter: {
      card: "summary_large_image",
      title: t("ogTitle"),
      description: t("ogDescription"),
    },
  };
}

export default async function AIFirstMovePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const [tMeta, tFaq, tCta] = await Promise.all([
    getTranslations({ locale, namespace: "aiFirstMove.meta" }),
    getTranslations({ locale, namespace: "aiFirstMove.faq" }),
    getTranslations({ locale, namespace: "aiFirstMove.cta" }),
  ]);
  const faqItems = tFaq.raw("items") as FaqItem[];
  const homeUrl = `${siteConfig.site_domain}${localePath(locale)}`;
  const pageUrl = `${siteConfig.site_domain}${localePath(locale, PATH)}`;

  const schemas = [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: "AI First Move",
      serviceType: tMeta("serviceType"),
      description: tMeta("description"),
      provider: {
        "@type": "Organization",
        name: "Cabana Data",
        url: siteConfig.site_domain,
      },
      areaServed: ["Costa Rica", "Latinoamérica"],
      url: pageUrl,
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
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
        {
          "@type": "ListItem",
          position: 2,
          name: "AI First Move",
          item: pageUrl,
        },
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
      <VideoSection video="ai-first-move" hasStickyCta />
      <MomentSection />
      <SolutionSection />
      <DeliverablesSection />
      <ProcessSection />
      <GuideSection guide="ai-first-move" />
      <FaqSection />
      <FinalCTASection />
      <StickyCTA guide="ai-first-move" label={tCta("button")} />
    </>
  );
}
