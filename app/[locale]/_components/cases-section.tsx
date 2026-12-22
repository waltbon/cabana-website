import { trazoTags } from "@/components/ui/trazo";
import { getTranslations } from "next-intl/server";
import { ArrowRight } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { Badge } from "@/components/ui/badge";

type Case = {
  industry: string;
  metric: string;
  metricLabel: string;
};

type Metric = { value: string; label: string };

// Until /casos exists, each card links to its impact area (copy 6M-02.0).
// "Ver todos los casos" (inicio.cases.cta) stays hidden until then.
const caseAreas = [
  "/lo-que-hacemos/automatizacion-con-agentes-de-ia",
  "/lo-que-hacemos/modernizacion-de-datos",
  "/lo-que-hacemos/productos-digitales",
];

/**
 * Results (#casos): the anchor case on top of three case cards (design:
 * CH-inicio-v3). The anchor's figures render once `cases.anchor.metrics`
 * has them (pending client approval).
 */
export async function CasesSection() {
  const t = await getTranslations("inicio.cases");
  const items = t.raw("items") as Case[];
  const metrics = t.raw("anchor.metrics") as Metric[];

  return (
    <section id="casos" className="scroll-mt-20 bg-section-dark py-16 md:py-24">
      <div className="container flex flex-col gap-10 md:gap-12">
        <div className="flex flex-col gap-4">
          <Badge variant="pretitle" className="self-start">
            {t("eyebrow")}
          </Badge>
          <h2 className="text-white">{t.rich("title", trazoTags)}</h2>
          <p className="text-lg text-slate-300">{t("intro")}</p>
        </div>

        <article className="grid gap-7 rounded-xl border border-cabana-green/25 bg-section-dark-2 p-6 md:p-12 lg:grid-cols-[1fr_auto] lg:items-center lg:gap-16">
          <div className="flex flex-col gap-4">
            <span className="text-xs font-semibold uppercase tracking-wide text-cabana-green">
              {t("anchor.industry")}
            </span>
            <h3 className="text-2xl font-bold text-white md:text-3xl">{t("anchor.title")}</h3>
            <p className="text-slate-300 md:text-lg">{t("anchor.body")}</p>
          </div>
          {metrics.length > 0 && (
            <dl className="flex flex-col lg:w-115">
              {metrics.map((metric) => (
                <div
                  key={metric.label}
                  className="flex items-center gap-5 border-b border-white/10 py-4.5"
                >
                  <dt className="w-18 shrink-0 text-3xl font-bold leading-none text-cabana-green md:w-30 md:text-4xl">
                    {metric.value}
                  </dt>
                  <dd className="text-slate-300">{metric.label}</dd>
                </div>
              ))}
            </dl>
          )}
        </article>

        <ul className="grid gap-6 md:grid-cols-3">
          {items.map((item, i) => (
            <li key={item.metric}>
              <Link
                href={caseAreas[i]}
                className="group flex h-full flex-col gap-3.5 rounded-xl bg-section-dark-2 p-6 md:p-8 focus-visible:ring-2 focus-visible:ring-ring"
              >
                <span className="text-xs font-semibold uppercase text-cabana-green">
                  {item.industry}
                </span>
                <span className="text-3xl font-bold text-cabana-green md:text-4xl">
                  {item.metric}
                </span>
                <span className="text-slate-300">{item.metricLabel}</span>
                <span className="mt-auto inline-flex items-center gap-2 pt-2 text-sm font-semibold text-white">
                  <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
