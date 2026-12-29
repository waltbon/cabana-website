import { trazoTags } from "@/components/ui/trazo";
import { getTranslations } from "next-intl/server";
import { SectionHeading } from "./section-heading";

type MomentItem = { title: string; body: string };

export async function MomentSection() {
  const t = await getTranslations("rutaDatosIa.moment");
  const items = t.raw("items") as MomentItem[];

  return (
    <section className="bg-background py-16 md:py-24">
      <div className="container grid gap-8 lg:grid-cols-2 lg:gap-20">
        <SectionHeading eyebrow={t("eyebrow")}>
          <h2 className="text-foreground">{t.rich("title", trazoTags)}</h2>
        </SectionHeading>
        <div className="flex flex-col gap-5 text-lg">
          <p className="text-muted-foreground">{t("intro")}</p>
          <ul className="flex list-disc flex-col gap-4 pl-5 text-muted-foreground marker:text-primary">
            {items.map((item) => (
              <li key={item.title}>
                <strong className="font-semibold text-foreground">{item.title}</strong> {item.body}
              </li>
            ))}
          </ul>
          <p className="text-foreground">{t("outro")}</p>
        </div>
      </div>
    </section>
  );
}
