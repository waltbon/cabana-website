import { IlustracionAnimada } from "@/components/ilustraciones/ilustracion-animada";
import type { IlustracionSlug } from "@/components/ilustraciones/registry";
import { ArrowRight, ArrowUpRight, Sparkles } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";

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
  const t = await getTranslations("inicio.doors");
  const doors = t.raw("items") as Door[];

  return (
    <section className="bg-background py-16 md:py-24">
      <div className="container flex flex-col gap-10 md:gap-12">
        <h2 className="text-foreground">{t("title")}</h2>
        <div className="grid gap-4 md:gap-6 lg:grid-cols-2">
          {doors.map((door, d) => (
            <article
              key={door.title}
              className="flex flex-col gap-6 rounded-xl border bg-section-light p-6 md:p-10"
            >
              <div className="flex flex-col gap-3">
                <p className="font-semibold italic text-primary">{door.question}</p>
                <h3 className="text-foreground">{door.title}</h3>
                <p className="text-muted-foreground">{door.body}</p>
              </div>
              <ul
                className={
                  doorAreas[d].length === 3
                    ? "grid gap-2.5 sm:grid-cols-3 sm:gap-3"
                    : "grid gap-2.5 sm:grid-cols-2 sm:gap-3"
                }
              >
                {door.areas.map((area, i) => (
                  <li key={area} className="flex">
                    <AreaCard name={area} slug={doorAreas[d][i]} />
                  </li>
                ))}
              </ul>
              <Link
                href={doorHrefs[d]}
                className="mt-auto inline-flex items-center gap-2 self-start rounded-sm pt-2 font-semibold text-primary hover:underline focus-visible:ring-2 focus-visible:ring-ring"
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

/** Compact area card: doodle on top (left on mobile), name and arrow below. */
function AreaCard({ name, slug }: { name: string; slug: string }) {
  return (
    <Link
      href={`/lo-que-hacemos/${slug}`}
      className="group flex w-full items-center gap-3 rounded-lg border bg-background p-1.5 shadow-xs transition-shadow hover:shadow-md focus-visible:ring-2 focus-visible:ring-ring sm:flex-col sm:items-stretch sm:gap-0"
    >
      <span className="relative h-17 w-24 shrink-0 overflow-hidden rounded-md bg-section-slate sm:h-28 sm:w-full">
        <IlustracionAnimada
          slug={slug as IlustracionSlug}
          src={`/home/areas/${slug}.webp`}
          sizes="(min-width: 640px) 240px, 96px"
          fit="contain"
        />
      </span>
      <span className="flex flex-1 items-center gap-2 sm:items-end sm:px-1.5 sm:pt-3 sm:pb-1.5 sm:pl-2">
        <span className="flex-1 text-sm font-semibold leading-snug text-foreground">{name}</span>
        <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-cabana-light text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
          <ArrowUpRight className="size-3.5" aria-hidden />
        </span>
      </span>
    </Link>
  );
}
