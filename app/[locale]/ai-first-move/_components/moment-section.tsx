import { getTranslations } from "next-intl/server";
import { trazoTags } from "@/components/ui/trazo";
import { SectionHeading } from "@/components/section-heading";

export async function MomentSection() {
  const t = await getTranslations("aiFirstMove.moment");

  return (
    <section className="bg-background py-16 md:py-24">
      <div className="container grid gap-6 lg:grid-cols-[32rem_1fr] lg:items-end lg:gap-20">
        <SectionHeading eyebrow={t("eyebrow")}>
          <h2 className="text-foreground">{t.rich("title", trazoTags)}</h2>
        </SectionHeading>
        <p className="text-lg text-muted-foreground md:text-xl">{t("body")}</p>
      </div>
    </section>
  );
}
