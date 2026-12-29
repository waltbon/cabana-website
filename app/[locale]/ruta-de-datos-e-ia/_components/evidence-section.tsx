import { FileSearch, ShieldCheck, Users, Workflow } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { trazoTags } from "@/components/ui/trazo";
import { SectionHeading } from "@/components/section-heading";

type EvidenceItem = { title: string; body: string };

/** Same order as `evidence.items`. */
const icons = [FileSearch, ShieldCheck, Users];

export async function EvidenceSection() {
  const t = await getTranslations("rutaDatosIa.evidence");
  const items = t.raw("items") as EvidenceItem[];

  return (
    <section className="bg-background py-16 md:py-24">
      <div className="container flex flex-col gap-8 md:gap-12">
        <SectionHeading eyebrow={t("eyebrow")}>
          <h2 className="max-w-3xl text-foreground">{t.rich("title", trazoTags)}</h2>
        </SectionHeading>
        <div className="grid gap-8 lg:grid-cols-[1fr_26rem] lg:gap-16">
          <ul>
            {items.map((item, i) => {
              const Icon = icons[i];
              return (
                <li key={item.title} className="group flex gap-4 md:gap-6">
                  <div className="flex flex-col items-center" aria-hidden>
                    <span className="flex size-11 items-center justify-center rounded-full bg-cabana-green text-cabana-dark md:size-14">
                      <Icon className="size-5 md:size-6.5" />
                    </span>
                    <span className="w-0.5 grow bg-foreground group-last:hidden" />
                  </div>
                  <div className="flex flex-col gap-2 pt-2 pb-8 group-last:pb-0 md:pt-3 md:pb-10">
                    <h3 className="text-xl leading-7 text-foreground md:text-2xl">{item.title}</h3>
                    <p className="text-muted-foreground md:text-lg">{item.body}</p>
                  </div>
                </li>
              );
            })}
          </ul>
          <div className="flex flex-col justify-between gap-8 rounded-xl bg-section-dark p-7 lg:p-10">
            <Workflow className="size-9 text-cabana-green lg:size-12" aria-hidden />
            <p className="text-2xl leading-snug font-semibold text-white lg:text-3xl lg:leading-snug">
              {t("proof")}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
