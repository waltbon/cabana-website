import Image from "next/image";
import { ArrowRight, CircleCheck } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { Badge } from "@/components/ui/badge";
import { Link } from "@/i18n/navigation";

/** Real team photo between Cases and Method (design: CH-equipo-home, option A). */
export async function TeamSection() {
  const [t, tTeam] = await Promise.all([
    getTranslations("inicio.team"),
    getTranslations("comoTrabajamos.team"),
  ]);
  const proof = tTeam.raw("proof") as string[];

  return (
    <section className="bg-background py-16 md:py-24">
      <div className="container flex flex-col gap-8 lg:flex-row lg:items-center lg:gap-20">
        <figure className="flex w-full flex-col gap-3 lg:max-w-150">
          <div className="relative aspect-[10/7] w-full overflow-hidden rounded-xl bg-cabana-slate">
            <Image
              src="/inicio/equipo-cabana.webp"
              alt={t("imageAlt")}
              fill
              sizes="(min-width: 1024px) 600px, 100vw"
              className="object-cover"
            />
          </div>
          <figcaption className="text-sm text-muted-foreground">{t("caption")}</figcaption>
        </figure>
        <div className="flex flex-1 flex-col gap-8">
          <div className="flex flex-col gap-4">
            <Badge variant="pretitle" className="self-start">
              {tTeam("eyebrow")}
            </Badge>
            <h2 className="text-foreground">{t("title")}</h2>
            <p className="text-lg text-muted-foreground">{t("intro")}</p>
          </div>
          <ul className="flex flex-col gap-2.5">
            {proof.map((item) => (
              <li key={item} className="flex items-start gap-2.5 font-medium text-foreground">
                <CircleCheck className="mt-0.5 size-4.5 shrink-0 text-primary" aria-hidden />
                {item}
              </li>
            ))}
          </ul>
          <Link
            href="/como-trabajamos#equipo"
            className="inline-flex items-center gap-2 self-start rounded-sm font-semibold text-primary hover:underline focus-visible:ring-2 focus-visible:ring-ring"
          >
            {t("link")}
            <ArrowRight className="size-4" aria-hidden />
          </Link>
        </div>
      </div>
    </section>
  );
}
