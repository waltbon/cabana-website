import { CalendarClock, Database, ListChecks } from "lucide-react";
import { ServiceHero } from "@/components/service-hero";
import { getRutaDatosIaTranslations } from "../lib/i18n";

const factIcons = [CalendarClock, ListChecks, Database];

export async function HeroSection() {
  const t = await getRutaDatosIaTranslations("hero");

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
      ctaSecondaryHref="#incluye"
      image={{ src: "/services/hero/ruta-ia-roadmap.webp", alt: t("imageAlt"), fit: "contain" }}
    />
  );
}
