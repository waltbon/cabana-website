import { Building2, CalendarClock, ListChecks } from "lucide-react";
import { ServiceHero } from "@/components/service-hero";
import { getTranslations } from "next-intl/server";

const factIcons = [CalendarClock, ListChecks, Building2];

export async function HeroSection() {
  const t = await getTranslations("rutaDatosIa.hero");

  return (
    <ServiceHero
      eyebrow={t("eyebrow")}
      title={t("title")}
      subtitle={t("subtitle")}
      facts={t.raw("facts") as string[]}
      factIcons={factIcons}
      ctaPrimary={t("ctaPrimary")}
      ctaPrimaryHref="/contact?interes=ruta-datos-ia"
      ctaSecondary={t("ctaSecondary")}
      ctaSecondaryHref="#ejemplo"
      image={{ src: "/services/hero/ruta-ia-roadmap.webp", alt: t("imageAlt"), fit: "contain" }}
    />
  );
}
