import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTranslations } from "next-intl/server";
import { CTASection } from "@/components/capacidades/cta-section";
import { localePath } from "@/components/capacidades/config";
import { breadcrumbList } from "@/components/seo/page-schemas";
import { siteConfig } from "@/site.config";
import { ArchitectureSection } from "./_components/architecture-section";
import { BuiltSection } from "./_components/built-section";
import { ChangeSection } from "./_components/change-section";
import { DecisionSection } from "./_components/decision-section";
import { HeroSection } from "./_components/hero-section";
import { MetricsSection } from "./_components/metrics-section";
import { ProfileSection } from "./_components/profile-section";
import { QuoteSection } from "./_components/quote-section";
import { SituationSection } from "./_components/situation-section";

const PATH = "/casos-de-exito/london-media";

/**
 * The client has not approved the case yet: the page answers 404 in production
 * and stays out of the sitemap, the menu and llms.txt. To publish it, remove
 * this flag, `robots` below and every block marked as pending.
 */
const IS_BLOCKED = process.env.VERCEL_ENV === "production";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  if (IS_BLOCKED) notFound();
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "casoLondon.meta" });
  const title = t("title");
  const description = t("description");
  const images = [
    { url: "/opengraph-image.jpeg", width: 1200, height: 630, alt: siteConfig.site_name },
  ];

  return {
    // The title already ends in "| Cabana Data"; skip the layout template
    title: { absolute: title },
    description,
    robots: { index: false, follow: false, googleBot: { index: false, follow: false } },
    alternates: {
      canonical: localePath(locale, PATH),
      languages: {
        es: localePath("es", PATH),
        en: localePath("en", PATH),
        "x-default": localePath("es", PATH),
      },
    },
    openGraph: {
      title,
      description,
      url: `${siteConfig.site_domain}${localePath(locale, PATH)}`,
      siteName: siteConfig.site_name,
      locale: locale === "es" ? "es_CR" : "en_US",
      type: "article",
      images,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: images.map((image) => image.url),
    },
  };
}

export default async function LondonMediaCasePage({ params }: Props) {
  if (IS_BLOCKED) notFound();
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "casoLondon.meta" });
  // "Casos de éxito" has no page of its own yet, so it is left out of the list
  const breadcrumbs = breadcrumbList(locale, [
    { name: t("breadcrumbHome"), path: "" },
    { name: t("breadcrumbCurrent"), path: PATH },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbs) }}
      />
      <HeroSection />
      <ProfileSection />
      <SituationSection />
      <DecisionSection />
      <BuiltSection />
      <MetricsSection />
      <ChangeSection />
      <QuoteSection />
      <ArchitectureSection />
      <CTASection namespace="casoLondon.cta" href="/contact" className="pt-0 md:pt-0" />
    </>
  );
}
