import { ArrowDown, ArrowRight } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { SectionHeading } from "@/components/section-heading";
import { Badge } from "@/components/ui/badge";
import { trazoTags } from "@/components/ui/trazo";

type Row = { before: string; after: string };

export async function ChangeSection() {
  const [t, tCase] = await Promise.all([
    getTranslations("casoLondon.change"),
    getTranslations("casoLondon"),
  ]);
  const rows = t.raw("rows") as Row[];

  return (
    <section className="bg-section-dark py-16 md:py-24">
      <div className="container flex flex-col gap-8 md:gap-12">
        <SectionHeading eyebrow={t("eyebrow")}>
          <h2 className="text-white">{t.rich("title", trazoTags)}</h2>
        </SectionHeading>

        <div className="lg:overflow-hidden lg:rounded-xl">
          <div className="hidden grid-cols-[5fr_7fr] text-2xl font-semibold lg:grid" aria-hidden>
            <span className="bg-section-dark-2 px-8 py-4 text-white">{t("before")}</span>
            <span className="bg-cabana-green px-14 py-4 text-cabana-dark">{t("after")}</span>
          </div>
          <ul className="flex flex-col gap-4 lg:gap-0">
            {rows.map(({ before, after }) => (
              <li
                key={before}
                className="relative grid overflow-hidden rounded-xl lg:min-h-25 lg:grid-cols-[5fr_7fr] lg:overflow-visible lg:rounded-none"
              >
                <div className="flex flex-col justify-center gap-1 bg-section-dark-2 px-5 py-4 text-slate-300 lg:border-t lg:border-white/15 lg:py-5 lg:pr-12 lg:pl-8 lg:text-lg lg:leading-snug">
                  <span className="text-sm font-semibold text-slate-400 lg:sr-only">
                    {t("before")}
                  </span>
                  {before}
                </div>
                <div className="flex flex-col justify-center gap-1 bg-cabana-green px-5 py-4 text-lg leading-snug font-semibold text-cabana-dark lg:border-t lg:border-cabana-dark/20 lg:px-14 lg:py-5 lg:text-xl lg:leading-snug">
                  <span className="flex items-center gap-2 text-sm lg:sr-only">
                    {t("after")}
                    <ArrowDown className="size-4" aria-hidden />
                  </span>
                  {after}
                </div>
                <span
                  className="absolute top-1/2 left-[calc(100%*5/12)] hidden size-11 -translate-1/2 items-center justify-center rounded-full border-2 border-cabana-green bg-section-dark text-cabana-green lg:flex"
                  aria-hidden
                >
                  <ArrowRight className="size-5" />
                </span>
              </li>
            ))}
          </ul>
        </div>

        {/* Pending: the client has to confirm the hours before and after */}
        <div className="flex flex-col gap-5 rounded-xl border-2 border-dashed border-cabana-green p-6 md:flex-row md:items-center md:gap-12 md:px-10 md:py-8">
          <p
            className="flex items-center gap-5 text-4xl font-bold whitespace-nowrap text-cabana-green md:text-[56px] md:leading-none"
            aria-hidden
          >
            <span className="text-slate-400">{t("result.placeholder")}</span>
            <ArrowRight className="size-6 md:size-8" />
            {t("result.placeholder")}
          </p>
          <div className="flex flex-col gap-2">
            <Badge variant="pretitle" className="self-start">
              {tCase("pending")}
            </Badge>
            <h3 className="text-white">{t("result.title")}</h3>
            <p className="text-slate-300">{t("result.body")}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
