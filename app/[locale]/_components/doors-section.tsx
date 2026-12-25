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

/** Two entry points side by side: data, or a concrete need (design: PG/index). */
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
        {/* Subgrid keeps intro, areas and link aligned across both doors */}
        <div className="grid gap-6 xl:grid-cols-2 xl:grid-rows-[auto_1fr_auto]">
          {doors.map((door, d) => (
            <article
              key={door.title}
              className="grid gap-6 rounded-xl border bg-section-light p-4 sm:p-6 md:p-8 xl:row-span-3 xl:p-6 xl:grid-rows-subgrid"
            >
              <div className="flex flex-col gap-2 md:gap-3">
                <p className="font-semibold italic text-primary md:text-lg">{door.question}</p>
                <h3 className="text-foreground">{door.title}</h3>
                <p className="text-muted-foreground">{door.body}</p>
              </div>
              <ul className="grid auto-rows-fr gap-3">
                {door.areas.map((area, i) => (
                  <li key={area} className="flex">
                    <AreaRow
                      name={area}
                      slug={doorAreas[d][i]}
                      change={changeOf(doorAreas[d][i])}
                    />
                  </li>
                ))}
              </ul>
              <Link
                href={doorHrefs[d]}
                className="inline-flex items-center gap-2 self-start justify-self-start rounded-sm font-semibold text-primary hover:underline focus-visible:ring-2 focus-visible:ring-ring"
              >
                {door.cta}
                <ArrowRight className="size-4" aria-hidden />
              </Link>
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

/** Area row: doodle on the left, name and one-line change, arrow. The whole row is the link. */
function AreaRow({ name, slug, change }: { name: string; slug: string; change?: string }) {
  return (
    <Link
      href={`/lo-que-hacemos/${slug}`}
      className="group flex w-full overflow-hidden rounded-xl border bg-background shadow-xs transition-all hover:border-primary hover:shadow-lg focus-visible:ring-2 focus-visible:ring-ring"
    >
      <span className="relative min-h-36 w-28 shrink-0 bg-section-slate transition-colors group-hover:bg-cabana-light sm:w-44">
        <span className="absolute inset-2 sm:inset-3">
          <IlustracionAnimada
            slug={slug as IlustracionSlug}
            src={`/home/areas/${slug}.webp`}
            sizes="(min-width: 640px) 176px, 112px"
            fit="contain"
          />
        </span>
      </span>
      <span className="flex min-w-0 flex-1 flex-col justify-center gap-1 px-3.5 py-3 sm:gap-2 sm:px-5 sm:py-4">
        <span className="text-balance font-bold leading-snug text-foreground transition-colors group-hover:text-primary sm:text-lg sm:leading-snug">
          {name}
        </span>
        {change && <span className="text-sm text-muted-foreground">{change}</span>}
      </span>
      <span className="hidden items-center pr-5 sm:flex">
        <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-cabana-light text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
          <ArrowUpRight className="size-4" aria-hidden />
        </span>
      </span>
    </Link>
  );
}
