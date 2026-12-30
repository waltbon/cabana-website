import Image from "next/image";
import { ArrowDown } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Link } from "@/i18n/navigation";
import { GuideHeroButton } from "@/components/service-guide/guide-hero-button";

type Fact = { figure: string; text: string };

export async function HeroSection() {
  const t = await getTranslations("rutaDatosIa.hero");
  const facts = t.raw("facts") as Fact[];

  return (
    <section className="bg-section-dark">
      <div className="container flex flex-col gap-6 pt-12 pb-10 md:gap-14 md:pt-16 md:pb-16">
        <div className="grid items-center gap-6 lg:grid-cols-[1fr_28rem] lg:gap-12">
          <div className="flex flex-col gap-5 md:gap-6">
            <Badge variant="pretitle" className="self-start">
              {t("eyebrow")}
            </Badge>
            <h1 className="text-4xl text-balance text-white md:text-[56px] md:leading-[1.08]">
              {t("title")}
            </h1>
            <p className="text-[17px] text-slate-300 md:text-lg">{t("subtitle")}</p>
            <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
              <Button asChild size="lg">
                <Link href="/contact?interes=ruta-datos-ia">{t("ctaPrimary")}</Link>
              </Button>
              <GuideHeroButton guide="ruta-datos-ia" />
              <a
                href="#ejemplo"
                className="inline-flex min-h-11 items-center justify-center gap-2 whitespace-nowrap rounded-sm px-2 font-semibold text-cabana-green hover:underline focus-visible:ring-2 focus-visible:ring-ring"
              >
                {t("ctaSecondary")}
                <ArrowDown className="size-4" aria-hidden />
              </a>
            </div>
          </div>
          <Image
            src="/services/hero/ruta-ia-roadmap.webp"
            alt={t("imageAlt")}
            width={2000}
            height={2000}
            priority
            sizes="(min-width: 1024px) 448px, 320px"
            className="mx-auto h-auto w-full max-w-80 lg:max-w-none"
          />
        </div>
        <ul className="grid md:grid-cols-3 md:gap-8">
          {facts.map(({ figure, text }) => (
            <li
              key={figure}
              className="flex flex-col gap-1 border-t border-white/20 py-4.5 text-white md:pt-6 md:pb-0 md:text-lg"
            >
              <strong className="text-[28px] leading-tight font-bold text-cabana-green md:text-4xl">
                {figure}
              </strong>{" "}
              {text}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
