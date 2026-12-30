import Image from "next/image";
import { ArrowDown, CalendarRange, Target, UsersRound } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Link } from "@/i18n/navigation";
import { GuideHeroButton } from "@/components/service-guide/guide-hero-button";

/** Same order as `hero.facts`: specialties, one use case, timeline. */
const factIcons = [UsersRound, Target, CalendarRange];

export async function HeroSection() {
  const t = await getTranslations("aiFirstMove.hero");
  const facts = t.raw("facts") as string[];

  return (
    <section className="bg-section-dark">
      <div className="container flex flex-col gap-6 pt-12 pb-10 md:gap-14 md:pt-16 md:pb-16">
        <div className="grid items-center gap-6 lg:grid-cols-[1fr_27rem] lg:gap-12">
          <div className="flex flex-col gap-5 md:gap-6">
            <Badge variant="pretitle" className="self-start">
              {t("eyebrow")}
            </Badge>
            <h1 className="text-4xl text-white md:text-[52px] md:leading-[1.08]">
              {t("title")}
            </h1>
            <p className="text-[17px] text-slate-300 md:text-lg">{t("subtitle")}</p>
            <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
              <Button asChild size="lg">
                <Link href="/contact?interes=ai-first-move">{t("ctaPrimary")}</Link>
              </Button>
              <GuideHeroButton guide="ai-first-move" />
              <a
                href="#solucion"
                className="inline-flex min-h-11 items-center justify-center gap-2 whitespace-nowrap rounded-sm px-2 font-semibold text-cabana-green hover:underline focus-visible:ring-2 focus-visible:ring-ring"
              >
                {t("ctaSecondary")}
                <ArrowDown className="size-4" aria-hidden />
              </a>
            </div>
          </div>
          <Image
            src="/services/hero/ai-first-move-roadmap.webp"
            alt={t("imageAlt")}
            width={2000}
            height={2000}
            priority
            sizes="(min-width: 1024px) 432px, 320px"
            className="mx-auto h-auto w-full max-w-80 lg:max-w-none"
          />
        </div>
        <ul className="grid md:grid-cols-3 md:gap-8">
          {facts.map((fact, i) => {
            const Icon = factIcons[i];
            return (
              <li
                key={fact}
                className="flex items-center gap-4 border-t border-white/20 py-4.5 font-medium text-white md:pt-6 md:pb-0 md:text-lg"
              >
                <Icon className="size-7 shrink-0 text-cabana-green" aria-hidden />
                {fact}
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
