import {
  Files,
  Info,
  MessageSquareText,
  MoveUpRight,
  PencilRuler,
  ShieldCheck,
} from "lucide-react";
import { getTranslations } from "next-intl/server";
import { trazoTags } from "@/components/ui/trazo";
import { SectionHeading } from "@/components/section-heading";

type Point = { title: string; body: string };

/** Same order as `solution.items`. */
const pointIcons = [PencilRuler, ShieldCheck, MoveUpRight];
/** The situation in the example, then what the solution does with it. */
const exampleIcons = [Files, MessageSquareText];

/** The service in three points, then an example that is clearly marked as illustrative. */
export async function SolutionSection() {
  const [t, tExample] = await Promise.all([
    getTranslations("aiFirstMove.solution"),
    getTranslations("aiFirstMove.example"),
  ]);
  const items = t.raw("items") as Point[];
  const example = tExample.raw("body") as string[];

  return (
    <section id="solucion" className="scroll-mt-14 bg-cabana-light py-16 md:py-24">
      <div className="container flex flex-col gap-8 md:gap-12">
        <SectionHeading eyebrow={t("eyebrow")}>
          <h2 className="max-w-4xl text-foreground">{t.rich("title", trazoTags)}</h2>
          <p className="max-w-3xl text-lg text-foreground">{t("intro")}</p>
        </SectionHeading>
        <ul className="grid gap-4 lg:grid-cols-3 lg:gap-6">
          {items.map((item, i) => {
            const Icon = pointIcons[i];
            return (
              <li key={item.title} className="flex flex-col gap-4 rounded-xl bg-card p-6 md:p-8">
                <Icon className="size-7 text-primary" aria-hidden />
                <h3 className="text-xl leading-7 text-foreground md:text-2xl">{item.title}</h3>
                <p className="text-muted-foreground md:text-lg">{item.body}</p>
              </li>
            );
          })}
        </ul>
        <figure className="flex flex-col gap-6 rounded-xl border-2 border-dashed border-foreground bg-section-light p-6 md:p-10">
          <figcaption className="flex items-center gap-2.5 self-start rounded-md bg-cabana-lime px-4 py-2.5 text-sm font-bold text-foreground md:text-base">
            <Info className="size-5 shrink-0" aria-hidden />
            {tExample("label")}
          </figcaption>
          <div className="grid gap-5 lg:grid-cols-2 lg:gap-12">
            {example.map((paragraph, i) => {
              const Icon = exampleIcons[i];
              return (
                <div key={paragraph} className="flex flex-col gap-4">
                  <Icon className="size-8 text-primary" aria-hidden />
                  <p className="text-foreground md:text-lg">{paragraph}</p>
                </div>
              );
            })}
          </div>
        </figure>
      </div>
    </section>
  );
}
