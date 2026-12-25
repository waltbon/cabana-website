import { trazoTags } from "@/components/ui/trazo";
import Image from "next/image";
import { ArrowRight, CircleCheck, MapPin } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { Badge } from "@/components/ui/badge";
import { Link } from "@/i18n/navigation";

type Member = { name: string; role: string };

/**
 * Team as the third block: wide real photo with the fact and the location on
 * it, members in a strip below (design: PG/index). Under lg, photo and
 * members share one card.
 */
export async function TeamSection() {
  const [t, tTeam] = await Promise.all([
    getTranslations("inicio.team"),
    getTranslations("comoTrabajamos.team"),
  ]);
  const members = tTeam.raw("members") as Member[];

  return (
    <section className="bg-section-light py-16 md:py-24">
      <div className="container grid gap-6 lg:grid-cols-2 lg:grid-rows-[auto_1fr] lg:gap-x-16 lg:gap-y-4">
        <div className="flex flex-col gap-4 lg:row-span-2 lg:self-end">
          <Badge variant="pretitle" className="self-start">
            {tTeam("eyebrow")}
          </Badge>
          <h2 className="text-foreground">{t.rich("title", trazoTags)}</h2>
        </div>
        <p className="text-lg text-muted-foreground">{t("body")}</p>
        <Link
          href="/como-trabajamos#equipo"
          className="order-last inline-flex items-center gap-2 self-start justify-self-start rounded-sm font-semibold text-primary hover:underline focus-visible:ring-2 focus-visible:ring-ring lg:order-none"
        >
          {t("link")}
          <ArrowRight className="size-4" aria-hidden />
        </Link>

        <div className="relative flex flex-col overflow-hidden rounded-xl border bg-background lg:col-span-2 lg:mt-8 lg:overflow-visible lg:border-0 lg:bg-transparent">
          <div className="relative aspect-[16/10] w-full overflow-hidden bg-cabana-slate lg:aspect-[12/5] lg:rounded-xl">
            <Image
              src="/inicio/equipo-cabana.webp"
              alt={t("imageAlt")}
              fill
              sizes="(min-width: 1200px) 1104px, 100vw"
              className="object-cover object-[50%_25%]"
            />
            <p className="absolute bottom-3 left-3 flex items-center gap-2 rounded-full bg-background px-3.5 py-2 text-sm font-semibold text-foreground lg:bottom-auto lg:left-auto lg:right-6 lg:top-6">
              <MapPin className="size-4 shrink-0 text-primary" aria-hidden />
              {t("location")}
            </p>
          </div>
          {/* No `relative` here: on lg the fact is placed on the photo, against the wrapper */}
          <div className="px-5 py-2 lg:z-10 lg:mx-10 lg:-mt-13 lg:rounded-xl lg:border lg:bg-background lg:px-8 lg:py-6 lg:shadow-lg">
            <p className="flex items-center gap-2 py-3 text-sm font-semibold text-foreground lg:absolute lg:left-6 lg:top-6 lg:rounded-full lg:bg-background lg:px-3.5 lg:py-2">
              <CircleCheck className="size-4 shrink-0 text-primary" aria-hidden />
              {t("fact")}
            </p>
            <ul className="lg:grid lg:grid-cols-5 lg:gap-6">
              {members.map((member) => (
                <li
                  key={member.name}
                  className="flex items-center justify-between gap-4 border-t py-3 lg:flex-col lg:items-start lg:justify-start lg:gap-1 lg:border-t-0 lg:py-0"
                >
                  <span className="hidden h-0.75 w-6 rounded-full bg-cabana-green lg:mb-2 lg:block" aria-hidden />
                  <span className="font-bold text-foreground lg:text-xl lg:leading-tight">{member.name}</span>
                  <span className="text-right text-sm text-muted-foreground lg:text-left">{member.role}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
