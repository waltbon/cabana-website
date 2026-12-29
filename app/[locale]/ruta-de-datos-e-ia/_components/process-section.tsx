import { CalendarCheck } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { trazoTags } from "@/components/ui/trazo";
import { cn } from "@/lib/utils";
import { SectionHeading } from "@/components/section-heading";

type Step = { label: string; title: string; body: string };

export async function ProcessSection() {
  const t = await getTranslations("rutaDatosIa.process");
  const steps = t.raw("steps") as Step[];

  return (
    <section className="bg-section-dark py-16 md:py-24">
      <div className="container flex flex-col gap-8 md:gap-12">
        <SectionHeading eyebrow={t("eyebrow")}>
          <h2 className="text-white">{t.rich("title", trazoTags)}</h2>
        </SectionHeading>
        <ol className="grid gap-1 lg:grid-cols-4">
          {steps.map((step, i) => {
            // The first step (preparation) happens before the 3 weeks of work
            const isPrep = i === 0;
            return (
              <li key={step.label} className="flex gap-5 lg:flex-col lg:gap-6">
                <span
                  className={cn(
                    "w-3 shrink-0 rounded-sm lg:hidden",
                    isPrep ? "border-2 border-dashed border-cabana-green" : "bg-cabana-green"
                  )}
                  aria-hidden
                />
                <div className="flex flex-col gap-2 pb-7 lg:gap-6 lg:pb-0">
                  <p
                    className={cn(
                      "text-sm font-bold text-cabana-green lg:flex lg:h-12 lg:items-center lg:rounded-md lg:px-4 lg:text-base",
                      isPrep
                        ? "lg:border-2 lg:border-dashed lg:border-cabana-green"
                        : "lg:bg-cabana-green lg:text-cabana-dark"
                    )}
                  >
                    {step.label}
                  </p>
                  <div className="flex flex-col gap-2 lg:pr-6">
                    <h3 className="text-xl leading-7 text-white md:text-2xl">{step.title}</h3>
                    <p className="text-slate-300 md:text-lg">{step.body}</p>
                  </div>
                </div>
              </li>
            );
          })}
        </ol>
        <div className="flex gap-4 border-t border-white/20 pt-6 md:pt-8">
          <CalendarCheck className="mt-0.5 size-6 shrink-0 text-cabana-green" aria-hidden />
          <p className="max-w-4xl text-white md:text-lg">{t("method")}</p>
        </div>
      </div>
    </section>
  );
}
