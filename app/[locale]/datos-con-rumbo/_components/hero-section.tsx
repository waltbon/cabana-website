import { getImageProps } from "next/image";
import { ShieldCheck, Timer, Users } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { GuideHeroButton } from "@/components/service-guide/guide-hero-button";
import { Link } from "@/i18n/navigation";

/** Same order as `hero.facts`. */
const icons = [Timer, Users, ShieldCheck];

export async function HeroSection() {
  const [t, tBoard] = await Promise.all([
    getTranslations("datosConRumbo.hero"),
    getTranslations("datosConRumbo.board"),
  ]);
  const facts = t.raw("facts") as string[];

  // The full board cannot be read on a phone, so mobile gets one zone of it
  const common = { alt: tBoard("alt"), sizes: "(min-width: 1200px) 1200px, 100vw" };
  const {
    props: { srcSet: board },
  } = getImageProps({
    ...common,
    src: "/datos-con-rumbo/lamina-completa.webp",
    width: 2400,
    height: 1204,
  });
  const { props: zone } = getImageProps({
    ...common,
    src: "/datos-con-rumbo/zona-3-camino.webp",
    width: 1600,
    height: 883,
    loading: "eager",
    fetchPriority: "high",
  });

  return (
    <section className="bg-section-dark">
      <div className="container flex flex-col gap-8 pt-12 pb-14 md:gap-12 md:pt-18 md:pb-22">
        <div className="grid gap-5 lg:grid-cols-[1fr_29.75rem] lg:items-end lg:gap-16">
          <div className="flex flex-col gap-3 md:gap-6">
            {/* Too long for a one-line badge on a phone: plain text there */}
            <Badge
              variant="pretitle"
              className="self-start max-md:rounded-none max-md:bg-transparent max-md:px-0 max-md:text-sm max-md:text-cabana-green max-md:normal-case"
            >
              {t("eyebrow")}
            </Badge>
            <h1 className="text-[42px] leading-tight text-white md:text-7xl">{t("title")}</h1>
            <p className="text-[22px] leading-snug font-semibold text-balance text-cabana-green md:text-[28px]">
              {t("tagline")}
            </p>
          </div>
          <div className="flex flex-col gap-6">
            <p className="text-[17px] text-slate-300 md:text-lg">{t("subtitle")}</p>
            <div className="flex flex-col gap-3 sm:flex-row sm:gap-4">
              <Button asChild size="lg">
                <Link href="/contact?interes=datos-con-rumbo">{t("ctaPrimary")}</Link>
              </Button>
              <GuideHeroButton guide="datos-con-rumbo" />
            </div>
          </div>
        </div>
        <ul className="grid md:grid-cols-3 md:gap-8">
          {facts.map((fact, i) => {
            const Icon = icons[i];
            return (
              <li
                key={fact}
                className="flex gap-3 border-t border-white/20 py-4 text-white md:pt-5 md:pb-0 md:text-lg"
              >
                <Icon className="mt-0.5 size-6 shrink-0 text-cabana-green" aria-hidden />
                {fact}
              </li>
            );
          })}
        </ul>
        <figure className="flex flex-col gap-3">
          <picture>
            <source
              media="(min-width: 768px)"
              srcSet={board}
              sizes={common.sizes}
              width={2400}
              height={1204}
            />
            {/* eslint-disable-next-line jsx-a11y/alt-text -- alt comes in the props */}
            <img {...zone} className="h-auto w-full rounded-xl" />
          </picture>
          <figcaption className="text-sm text-slate-300">{tBoard("label")}</figcaption>
        </figure>
      </div>
    </section>
  );
}
