import { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { Breadcrumbs } from "@/components/seo/breadcrumbs";
import { PrivacyContent } from "./_components/privacy-content";
import { openGraphBase } from "@/lib/share-image";
import { siteConfig } from "@/site.config";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "privacidad.seo" });
  const path = locale === "es" ? "/privacidad" : `/${locale}/privacidad`;
  return {
    title: t("title"),
    description: t("description"),
    alternates: {
      canonical: path,
      languages: {
        es: "/privacidad",
        en: "/en/privacidad",
        "x-default": "/privacidad",
      },
    },
    openGraph: { ...openGraphBase(locale), url: `${siteConfig.site_domain}${path}` },
  };
}

export default function PrivacidadPage() {
  return (
    <>
      <Breadcrumbs
        items={[{ name: "Política de Privacidad", href: "/privacidad" }]}
        className="sr-only"
      />
      <PrivacyContent />
    </>
  );
}
