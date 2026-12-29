import { trazoTags } from "@/components/ui/trazo";
import { getTranslations } from "next-intl/server";
import { SectionHeading } from "./section-heading";

type Dimension = { title: string; body: string };

/** What the service reviews (six dimensions, plus what AI needs) and what comes out of it. */
export async function SolutionSection() {
  const t = await getTranslations("rutaDatosIa.solution");
  const items = t.raw("items") as Dimension[];

  return (
    <section className="bg-section-light py-16 md:py-24">
      <div className="container flex flex-col gap-10">
        <SectionHeading eyebrow={t("eyebrow")} className="max-w-3xl">
          <h2 className="text-foreground">{t.rich("title", trazoTags)}</h2>
          <p className="text-lg text-muted-foreground">{t("intro")}</p>
        </SectionHeading>
        <ul className="grid list-disc gap-x-16 gap-y-4 pl-5 text-lg text-muted-foreground marker:text-primary md:grid-cols-2">
          {items.map((item) => (
            <li key={item.title}>
              <strong className="font-semibold text-foreground">{item.title}</strong> {item.body}
            </li>
          ))}
        </ul>
        <div className="flex max-w-3xl flex-col gap-5 text-lg text-muted-foreground">
          <p>
            <strong className="font-semibold text-foreground">{t("ai.title")}</strong> {t("ai.body")}
          </p>
          <p className="font-medium text-foreground">{t("together")}</p>
          <p>{t("architecture")}</p>
        </div>
      </div>
    </section>
  );
}
