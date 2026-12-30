import Image from "next/image";
import { FaroAnimado } from "@/components/faro/faro-animado";
import { getTranslations } from "next-intl/server";
import { Button } from "@/components/ui/button";
import { Link } from "@/i18n/navigation";

type Stat = { value: string; label: string };

/**
 * Split hero (design: CH-inicio-v3): copy on a dark band with diagonal accents
 * and the lighthouse on the right (below on mobile). Two actions and two
 * figures under the copy.
 */
export async function HeroSection() {
  const t = await getTranslations("inicio.hero");
  const stats = t.raw("stats") as Stat[];
  const [firstLine, secondLine] = t("title").split(/(?<=[.,])\s+/);

  return (
    <section className="relative bg-background">
      <div className="relative flex flex-col overflow-hidden bg-cabana-dark lg:block">
        {/* Decorative diagonals */}
        <div
          aria-hidden
          className="absolute inset-x-0 bottom-0 h-1/2 bg-cabana-navy/55 [clip-path:polygon(0_0,55%_100%,0_100%)]"
        />
        <div
          aria-hidden
          className="absolute inset-x-0 bottom-0 h-1/3 bg-section-dark-2 opacity-80 [clip-path:polygon(0_20%,40%_100%,0_100%)]"
        />

        <FaroAnimado className="relative order-last aspect-square w-full lg:absolute lg:top-14 lg:right-0 lg:w-[35%]">
          <Image
            src="/home/hero-faro.webp"
            alt={t("imageAlt")}
            fill
            priority
            sizes="(min-width: 1024px) 35vw, 100vw"
            className="object-contain"
          />
        </FaroAnimado>

        <div className="container relative py-14 lg:pt-16 lg:pb-24">
          <div className="flex max-w-200 flex-col gap-6">
            <h1 className="text-4xl text-white md:text-5xl lg:text-6xl">
              {firstLine}
              {secondLine && (
                <>
                  <br />
                  <span className="text-gradient-cabana-light">{secondLine}</span>
                </>
              )}
            </h1>
            <p className="max-w-150 text-base text-slate-300 md:text-lg">{t("subtitle")}</p>
          </div>

          <div className="mt-10 flex flex-col gap-10 lg:mt-12 lg:gap-12">
            <div className="flex flex-col gap-3 sm:flex-row sm:gap-4">
              <Button asChild size="lg" className="px-8">
                <Link href="/contact">{t("cta")}</Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="border-white/35 bg-transparent px-8 text-white hover:bg-white/10 hover:text-white"
              >
                <Link href="/lo-que-hacemos">{t("ctaSecondary")}</Link>
              </Button>
            </div>

            <dl aria-label={t("statsLabel")} className="flex items-center gap-6 sm:gap-10">
              {stats.map((stat, i) => (
                <div
                  key={stat.value}
                  className={
                    i > 0 ? "flex flex-col gap-1 border-l border-white/25 pl-6 sm:pl-10" : "flex flex-col gap-1"
                  }
                >
                  <dt className="text-2xl font-bold leading-none text-cabana-green md:text-3xl">
                    {stat.value}
                  </dt>
                  {stat.label && <dd className="text-sm text-cabana-light">{stat.label}</dd>}
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
