import { getTranslations } from "next-intl/server";
import { SectionHeading } from "@/components/section-heading";
import { trazoTags } from "@/components/ui/trazo";
import { ArchitectureDiagram } from "./architecture-diagram";
import { ArchitectureTopics, type Topic } from "./architecture-topics";

export async function ArchitectureSection() {
  const t = await getTranslations("casoLondon.architecture");
  const technologies = t.raw("technologies") as string[];

  return (
    <section id="arquitectura" className="scroll-mt-14 bg-background py-16 md:py-24">
      <div className="container flex flex-col gap-8 md:gap-12">
        <SectionHeading eyebrow={t("eyebrow")}>
          <h2 className="text-foreground">{t.rich("title", trazoTags)}</h2>
          <p className="max-w-3xl text-lg text-muted-foreground">{t("intro")}</p>
        </SectionHeading>
        <ArchitectureDiagram />
        <ArchitectureTopics topics={t.raw("topics") as Topic[]} />
        <div className="flex flex-col gap-3 md:flex-row md:items-center md:gap-4">
          <h3 className="text-base leading-6 text-foreground">{t("technologiesTitle")}</h3>
          <ul className="flex flex-wrap gap-2">
            {technologies.map((technology) => (
              <li
                key={technology}
                className="rounded-full border px-3 py-1 text-sm font-semibold text-foreground"
              >
                {technology}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
