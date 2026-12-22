import Image from "next/image";
import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

/** Split hero (ServiceHero layout) with one CTA: copy on dark, 1:1 illustration on the right. */
export async function HeroSection() {
  const t = await getTranslations("comoTrabajamos.hero");

  return (
    <section className="bg-background px-3 pt-3 pb-8 md:px-6 md:pt-6 md:pb-12">
      <div className="flex flex-col overflow-hidden rounded-xl bg-section-dark lg:min-h-160 lg:flex-row">
        <div className="relative aspect-square w-full shrink-0 lg:order-last lg:aspect-auto lg:w-[42%] xl:w-165">
          <Image
            src="/como-trabajamos/hero-balanza.webp"
            alt={t("imageAlt")}
            fill
            priority
            sizes="(min-width: 1024px) 42vw, 100vw"
            className="object-contain"
          />
        </div>
        <div className="flex flex-1 flex-col justify-center gap-5 px-6 pt-8 pb-10 md:gap-6 lg:py-16 lg:pr-14 lg:pl-20">
          <Badge variant="pretitle" className="self-start">
            {t("eyebrow")}
          </Badge>
          <h1 className="text-4xl text-white md:text-6xl md:leading-tight">
            {t("title")}
          </h1>
          {(t.raw("body") as string[]).map((p) => (
            <p key={p} className="text-base text-slate-300 md:text-lg">
              {p}
            </p>
          ))}
          <Button asChild size="lg" className="w-full sm:w-auto sm:self-start">
            <Link href="/contact">{t("cta")}</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
