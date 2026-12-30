import Image from "next/image";
import { ShieldCheck, Timer } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { SectionHeading } from "@/components/section-heading";
import { Button } from "@/components/ui/button";
import { trazoTags } from "@/components/ui/trazo";
import { WorkshopIllustration } from "@/components/workshop-illustration";
import { Link } from "@/i18n/navigation";
import { DATOS_CON_RUMBO_PATH } from "@/lib/datos-con-rumbo";

type Enabler = {
  name: string;
  tagline: string;
  summary: string;
  facts: string[];
  cta: string;
};

/** Same order as `enablers.items[].facts`. */
const factIcons = [Timer, ShieldCheck];

/** Private workshops: an optional way in, below the two services. */
export async function EnablersSection() {
  const [t, tPage] = await Promise.all([
    getTranslations("inicio.enablers"),
    getTranslations("datosConRumbo"),
  ]);
  const items = t.raw("items") as Enabler[];

  return (
    <section id="habilitadores" className="scroll-mt-20 bg-background py-16 md:py-24">
      <div className="container flex flex-col gap-8 md:gap-12">
        <SectionHeading eyebrow={t("eyebrow")}>
          <h2 className="text-foreground">{t.rich("title", trazoTags)}</h2>
          <p className="max-w-3xl text-lg text-muted-foreground">{t("intro")}</p>
        </SectionHeading>
        {items.map((item) => (
          <article
            key={item.name}
            className="grid gap-6 rounded-xl bg-cabana-light p-7 md:p-10 lg:grid-cols-[1fr_41.25rem] lg:items-center lg:gap-10"
          >
            <div className="flex flex-col gap-5 md:gap-6">
              <div className="flex flex-col gap-2">
                <h3 className="text-3xl leading-tight font-bold text-foreground md:text-5xl">
                  {item.name}
                </h3>
                <p className="text-lg leading-snug font-semibold text-balance text-primary md:text-xl">
                  {item.tagline}
                </p>
              </div>
              <p className="text-lg text-foreground">{item.summary}</p>
              <ul className="flex flex-col gap-3">
                {item.facts.map((fact, i) => {
                  const Icon = factIcons[i];
                  return (
                    <li key={fact} className="flex gap-3 text-foreground">
                      <Icon className="mt-0.5 size-5 shrink-0 text-primary" aria-hidden />
                      {fact}
                    </li>
                  );
                })}
              </ul>
              <Button asChild size="lg" className="w-full sm:w-auto sm:self-start">
                <Link href={DATOS_CON_RUMBO_PATH}>{item.cta}</Link>
              </Button>
            </div>
            <WorkshopCollage
              boardLabel={tPage("board.label")}
              illustrationLabel={tPage("evidence.imageLabel")}
              illustrationAlt={tPage("evidence.imageAlt")}
            />
          </article>
        ))}
        <p className="text-lg font-medium text-foreground">{t("note")}</p>
      </div>
    </section>
  );
}

/**
 * The board on the left and the illustration on the right. They overlap only
 * on the empty upper area of the board, so no card, label or face is covered.
 * All sizes are percentages of the collage width.
 */
function WorkshopCollage({
  boardLabel,
  illustrationLabel,
  illustrationAlt,
}: {
  boardLabel: string;
  illustrationLabel: string;
  illustrationAlt: string;
}) {
  const label = "text-sm text-foreground";

  return (
    <div className="mx-auto w-full max-w-[41.25rem]">
      <div className="relative">
        <figure className="relative z-10 ml-auto w-[59%] sm:w-[42.4%]">
          <WorkshopIllustration
            alt={illustrationAlt}
            sizes="(min-width: 640px) 470px, 100vw"
            className="ring-4 ring-cabana-light sm:ring-6"
          />
          {/* Beside the picture on mobile, below it from sm */}
          <figcaption
            className={`${label} absolute top-0 right-full mr-4 w-[calc(69.5%-1rem)] sm:top-full sm:right-0 sm:mt-3.5 sm:mr-0 sm:w-[44%]`}
          >
            {illustrationLabel}
          </figcaption>
        </figure>
        <figure className="-mt-[18%] w-full sm:-mt-[17.4%] sm:w-[78.8%]">
          <Image
            src="/datos-con-rumbo/zona-3-camino.webp"
            alt=""
            width={1600}
            height={883}
            sizes="(min-width: 640px) 520px, 100vw"
            className="h-auto w-full rounded-lg"
          />
          <figcaption className={`${label} mt-2.5`}>{boardLabel}</figcaption>
        </figure>
      </div>
    </div>
  );
}
