import { trazoTags } from "@/components/ui/trazo";
import { getTranslations } from "next-intl/server";
import { SectionHeading } from "./section-heading";

type EvidenceItem = { title: string; body: string };

export async function EvidenceSection() {
  const t = await getTranslations("rutaDatosIa.evidence");
  const items = t.raw("items") as EvidenceItem[];

  return (
    <section className="bg-background py-16 md:py-24">
      <div className="container grid gap-8 lg:grid-cols-[30rem_1fr] lg:gap-20">
        <div className="flex flex-col gap-6">
          <SectionHeading eyebrow={t("eyebrow")}>
            <h2 className="text-foreground">{t.rich("title", trazoTags)}</h2>
          </SectionHeading>
          <p className="text-lg font-medium text-foreground">{t("proof")}</p>
        </div>
        <ul className="divide-y">
          {items.map((item) => (
            <li key={item.title} className="py-5 text-muted-foreground first:pt-0">
              <strong className="font-semibold text-foreground">{item.title}</strong> {item.body}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
