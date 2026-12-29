import { ChartColumn, Database, KeyRound, Link2, Scale, Server, Sparkles, Users } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { trazoTags } from "@/components/ui/trazo";
import { ArchitectureSketch } from "./architecture-sketch";
import { SectionHeading } from "@/components/section-heading";

type Dimension = { title: string; body: string };

/** Same order as `solution.items`. */
const icons = [Database, Server, Scale, KeyRound, ChartColumn, Users];

/** What the service reviews (six dimensions, plus what AI needs) and what comes out of it. */
export async function SolutionSection() {
  const t = await getTranslations("rutaDatosIa.solution");
  const items = t.raw("items") as Dimension[];

  return (
    <section className="bg-cabana-light py-16 md:py-24">
      <div className="container flex flex-col gap-8 md:gap-12">
        <SectionHeading eyebrow={t("eyebrow")}>
          <h2 className="max-w-4xl text-foreground">{t.rich("title", trazoTags)}</h2>
          <p className="max-w-3xl text-lg text-foreground">{t("intro")}</p>
        </SectionHeading>
        <div className="grid gap-4 lg:grid-cols-[1fr_24rem] lg:gap-6">
          <div className="flex flex-col overflow-hidden rounded-xl bg-card">
            {/* The gap shows the border color as the lines of the grid */}
            <ul className="grid grow gap-px bg-border md:grid-cols-2">
              {items.map((item, i) => {
                const Icon = icons[i];
                return (
                  <li key={item.title} className="flex gap-4 bg-card px-6 py-5 md:p-7">
                    <Icon className="size-6 shrink-0 text-primary" aria-hidden />
                    <div className="flex flex-col gap-1">
                      <h3 className="text-lg leading-6 text-foreground">{item.title}</h3>
                      <p className="text-muted-foreground">{item.body}</p>
                    </div>
                  </li>
                );
              })}
            </ul>
            <div className="flex gap-4 bg-cabana-lime p-6 text-foreground md:p-7">
              <Sparkles className="mt-0.5 size-6 shrink-0" aria-hidden />
              <div className="flex flex-col gap-1.5">
                <h3 className="text-xl leading-7 md:text-2xl">{t("ai.title")}</h3>
                <p className="md:text-lg">{t("ai.body")}</p>
              </div>
            </div>
            <p className="flex items-center gap-4 p-6 font-semibold text-foreground md:px-7 md:text-lg">
              <Link2 className="mx-0.5 size-5 shrink-0 text-primary" aria-hidden />
              {t("together")}
            </p>
          </div>
          <div className="flex flex-col gap-7 rounded-xl bg-section-dark p-6 md:max-lg:flex-row md:max-lg:items-center lg:p-8">
            <div className="mx-auto w-full max-w-sm shrink-0 md:max-lg:w-1/2">
              <ArchitectureSketch />
            </div>
            <div className="flex flex-col gap-4">
              <p className="text-xl font-semibold text-white lg:text-[22px]">
                {t("architecture.lead")}
              </p>
              <p className="text-slate-300 md:text-lg">{t("architecture.body")}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
