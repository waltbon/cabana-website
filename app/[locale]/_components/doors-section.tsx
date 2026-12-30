import { trazoTags } from "@/components/ui/trazo";
import { IlustracionAnimada } from "@/components/ilustraciones/ilustracion-animada";
import type { IlustracionSlug } from "@/components/ilustraciones/registry";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";

type Door = {
  title: string;
  areas: string[];
};

// Same order as `inicio.doors.items[].areas`; slugs of /lo-que-hacemos/<slug>
// and of the doodles in public/home/areas/<slug>.webp.
const doorAreas = [
  ["modernizacion-de-datos", "ciencia-de-datos-y-machine-learning"],
  ["productos-digitales", "automatizacion-con-agentes-de-ia", "conocimiento-empresarial"],
];

/** What we modernize: two groups of areas, titles and doodles only (design: CH-inicio-servicios). */
export async function DoorsSection() {
  const t = await getTranslations("inicio.doors");
  const doors = t.raw("items") as Door[];

  return (
    <section className="bg-background py-16 md:py-24">
      <div className="container flex flex-col gap-8 md:gap-12">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between md:gap-12">
          <h2 className="text-foreground">{t.rich("title", trazoTags)}</h2>
          <Link
            href="/lo-que-hacemos"
            className="inline-flex min-h-11 shrink-0 items-center gap-2 self-start rounded-sm font-semibold text-primary hover:underline focus-visible:ring-2 focus-visible:ring-ring md:self-auto"
          >
            {t("link")}
            <ArrowRight className="size-4" aria-hidden />
          </Link>
        </div>
        {/* Subgrid keeps titles and areas aligned across both doors */}
        <div className="grid gap-6 xl:grid-cols-2 xl:grid-rows-[auto_1fr]">
          {doors.map((door, d) => (
            <article
              key={door.title}
              className="grid gap-6 rounded-xl border bg-section-light p-4 sm:p-6 md:p-8 xl:row-span-2 xl:p-6 xl:grid-rows-subgrid"
            >
              <h3 className="text-balance text-[1.75rem] font-bold leading-[1.12] tracking-tight text-foreground md:text-4xl md:leading-[1.12]">
                {door.title}
              </h3>
              <ul className="grid auto-rows-fr gap-3">
                {door.areas.map((area, i) => (
                  <li key={area} className="flex">
                    <AreaRow name={area} slug={doorAreas[d][i]} />
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/** Area row: doodle on the left, name, arrow. The whole row is the link. */
function AreaRow({ name, slug }: { name: string; slug: string }) {
  return (
    <Link
      href={`/lo-que-hacemos/${slug}`}
      className="group flex w-full overflow-hidden rounded-xl border bg-background shadow-xs transition-all hover:border-primary hover:shadow-lg focus-visible:ring-2 focus-visible:ring-ring"
    >
      <span className="relative min-h-28 w-28 shrink-0 bg-section-slate transition-colors group-hover:bg-cabana-light sm:min-h-32 sm:w-44">
        <span className="absolute inset-2 sm:inset-3">
          <IlustracionAnimada
            slug={slug as IlustracionSlug}
            src={`/home/areas/${slug}.webp`}
            sizes="(min-width: 640px) 176px, 112px"
            fit="contain"
          />
        </span>
      </span>
      <span className="flex min-w-0 flex-1 items-center px-3.5 py-3 sm:px-5 sm:py-4">
        <span className="text-balance text-xl font-bold leading-tight tracking-tight text-foreground transition-colors group-hover:text-primary sm:text-[1.625rem] sm:leading-[1.15]">
          {name}
        </span>
      </span>
      <span className="hidden items-center pr-5 sm:flex">
        <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-cabana-light text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
          <ArrowUpRight className="size-4" aria-hidden />
        </span>
      </span>
    </Link>
  );
}
