import { trazoTags } from "@/components/ui/trazo";
import { IlustracionAnimada } from "@/components/ilustraciones/ilustracion-animada";
import type { IlustracionSlug } from "@/components/ilustraciones/registry";
import { ArrowRight, ArrowUpRight, Sparkles } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { AREAS } from "../lo-que-hacemos/[area]/_components/areas";

type Door = {
  question: string;
  title: string;
  body: string;
  areas: string[];
  cta: string;
};

// Same order as `inicio.doors.items[].areas`; slugs of /lo-que-hacemos/<slug>
// and of the doodles in public/home/areas/<slug>.webp.
const doorAreas = [
  ["modernizacion-de-datos", "ciencia-de-datos-y-machine-learning"],
  ["productos-digitales", "automatizacion-con-agentes-de-ia", "conocimiento-empresarial"],
];
const doorHrefs = ["/lo-que-hacemos/modernizacion-de-datos", "/lo-que-hacemos"];

/** Two entry points: data, or a concrete need (design: CH-inicio-v3). */
export async function DoorsSection() {
  const [t, tAreas] = await Promise.all([
    getTranslations("inicio.doors"),
    getTranslations("loQueHacemos.areas"),
  ]);
  const doors = t.raw("items") as Door[];
  // One-line "change" per area, in AREAS order (copy of Lo que hacemos)
  const areaItems = tAreas.raw("items") as { change: string }[];
  const changeOf = (slug: string) => areaItems[AREAS.findIndex((a) => a.slug === slug)]?.change;

  return (
    <section className="bg-background py-16 md:py-24">
      <div className="container flex flex-col gap-10 md:gap-12">
        <h2 className="text-foreground">{t.rich("title", trazoTags)}</h2>
        <div className="flex flex-col gap-4 md:gap-6">
          {doors.map((door, d) => (
            <article
              key={door.title}
              className="grid gap-6 rounded-xl border bg-section-light p-6 md:p-8 lg:p-10 xl:grid-cols-[320px_1fr] xl:gap-10"
            >
              <div className="flex flex-col gap-3">
                <p className="font-semibold italic text-primary">{door.question}</p>
                <h3 className="text-foreground">{door.title}</h3>
                <p className="text-muted-foreground">{door.body}</p>
                <Link
                  href={doorHrefs[d]}
                  className="mt-2 inline-flex items-center gap-2 self-start rounded-sm font-semibold text-primary hover:underline focus-visible:ring-2 focus-visible:ring-ring xl:mt-auto"
                >
                  {door.cta}
                  <ArrowRight className="size-4" aria-hidden />
                </Link>
              </div>
              <ul
                className={
                  doorAreas[d].length === 3
                    ? "grid gap-4 sm:grid-cols-3"
                    : "grid gap-4 sm:grid-cols-2"
                }
              >
                {door.areas.map((area, i) => (
                  <li key={area} className="flex">
                    <AreaCard
                      name={area}
                      slug={doorAreas[d][i]}
                      change={changeOf(doorAreas[d][i])}
                      cta={tAreas("cardCta")}
                    />
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
        <p className="flex items-start gap-3 rounded-lg bg-cabana-light px-4 py-4 font-semibold text-foreground md:items-center md:px-6">
          <Sparkles className="mt-0.5 size-4.5 shrink-0 text-primary md:mt-0" aria-hidden />
          {t("note")}
        </p>
      </div>
    </section>
  );
}

/** Area card (cards B, CH-inicio-h2-cards): big doodle, name, one-line change, footer link. */
function AreaCard({
  name,
  slug,
  change,
  cta,
}: {
  name: string;
  slug: string;
  change?: string;
  cta: string;
}) {
  return (
    <Link
      href={`/lo-que-hacemos/${slug}`}
      className="group flex w-full flex-col overflow-hidden rounded-xl border bg-background shadow-xs transition-all hover:border-primary hover:shadow-lg focus-visible:ring-2 focus-visible:ring-ring"
    >
      <span className="relative h-44 w-full bg-section-slate p-4 md:h-49">
        <IlustracionAnimada
          slug={slug as IlustracionSlug}
          src={`/home/areas/${slug}.webp`}
          sizes="(min-width: 1024px) 320px, (min-width: 640px) 33vw, 100vw"
          fit="contain"
        />
      </span>
      <span className="flex flex-1 flex-col gap-2 p-5">
        <span className="text-lg font-bold leading-snug text-foreground transition-colors group-hover:text-primary">
          {name}
        </span>
        {change && <span className="text-sm text-muted-foreground">{change}</span>}
        <span className="mt-auto flex items-center justify-between gap-2 pt-3 text-sm font-semibold text-primary">
          <span className="group-hover:underline">{cta}</span>
          <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-cabana-light transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
            <ArrowUpRight className="size-4" aria-hidden />
          </span>
        </span>
      </span>
    </Link>
  );
}
