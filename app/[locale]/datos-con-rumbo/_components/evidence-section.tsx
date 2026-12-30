import { getTranslations } from "next-intl/server";
import { SectionHeading } from "@/components/section-heading";
import { trazoTags } from "@/components/ui/trazo";
import { WorkshopIllustration } from "@/components/workshop-illustration";

export async function EvidenceSection() {
  const t = await getTranslations("datosConRumbo.evidence");

  return (
    <section className="bg-section-dark py-16 md:py-24">
      <div className="container grid gap-8 lg:grid-cols-[1fr_32.5rem] lg:items-center lg:gap-20">
        <div className="flex flex-col gap-8">
          <SectionHeading eyebrow={t("eyebrow")}>
            <h2 className="text-white">{t.rich("title", trazoTags)}</h2>
            <p className="pt-2 text-slate-300 md:text-lg">{t("body")}</p>
          </SectionHeading>
          <p className="border-t-2 border-cabana-green pt-6 text-[22px] leading-snug font-semibold text-white md:border-t-0 md:border-l-2 md:py-2 md:pl-10 md:text-[28px]">
            {t("proof")}
          </p>
        </div>
        <figure className="flex w-full max-w-[32.5rem] flex-col gap-3">
          <WorkshopIllustration
            alt={t("imageAlt")}
            sizes="(min-width: 640px) 870px, 167vw"
          />
          <figcaption className="text-sm text-slate-300">{t("imageLabel")}</figcaption>
        </figure>
      </div>
    </section>
  );
}
