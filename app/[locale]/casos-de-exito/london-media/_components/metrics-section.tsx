import { ArrowDown, ArrowUp, Equal, FileCheck, Radio, Signpost, Tv } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { SectionHeading } from "@/components/section-heading";
import { Badge } from "@/components/ui/badge";
import { trazoTags } from "@/components/ui/trazo";
import { cn } from "@/lib/utils";

type Step = { title: string; body: string; output: string };

/** Same order as `metrics.benchmark.levels`. */
const levelIcons = [ArrowUp, Equal, ArrowDown];

const points = [
  [20, 96],
  [64, 74],
  [108, 138],
  [152, 110],
  [196, 66],
  [240, 82],
  [284, 120],
  [328, 70],
  [372, 78],
  [416, 36],
  [460, 56],
];
const lastPoint = [504, 12];

/** Purchases that start and end in different months. */
const purchases = [
  { Icon: Tv, bar: "ml-0 w-[58%]" },
  { Icon: Radio, bar: "ml-[21%] w-[52%]" },
  { Icon: Signpost, bar: "ml-[46%] w-[46%]" },
];

function BenchmarkChart() {
  return (
    <svg viewBox="0 0 524 152" className="h-auto w-full" fill="none" aria-hidden>
      <rect y="52" width="524" height="52" rx="6" className="fill-cabana-light" />
      <polyline
        points={[...points, lastPoint].map((point) => point.join(",")).join(" ")}
        strokeWidth="3"
        className="stroke-primary"
      />
      {points.map(([cx, cy]) => (
        <circle key={cx} cx={cx} cy={cy} r="5" className="fill-primary" />
      ))}
      <circle
        cx={lastPoint[0]}
        cy={lastPoint[1]}
        r="9.5"
        strokeWidth="3"
        className="fill-cabana-green stroke-foreground"
      />
    </svg>
  );
}

export async function MetricsSection() {
  const t = await getTranslations("casoLondon.metrics");
  const steps = t.raw("steps") as Step[];
  const levels = t.raw("benchmark.levels") as string[];
  const periods = t.raw("benchmark.periods") as string[];
  const months = t.raw("traditional.months") as string[];

  return (
    <section className="bg-section-light py-16 md:py-24">
      <div className="container flex flex-col gap-8 md:gap-12">
        <SectionHeading eyebrow={t("eyebrow")}>
          <h2 className="max-w-3xl text-foreground">{t.rich("title", trazoTags)}</h2>
          <p className="max-w-3xl text-lg text-muted-foreground">{t("intro")}</p>
        </SectionHeading>

        <ol className="grid gap-8 md:grid-cols-2 md:gap-x-1 lg:grid-cols-4">
          {steps.map((step, i) => (
            <li key={step.title} className="flex flex-col gap-4 md:gap-5">
              <h3 className="flex h-12 items-center gap-3 rounded-md bg-cabana-green px-4 text-lg text-cabana-dark">
                <span aria-hidden>{i + 1}</span>
                {step.title}
              </h3>
              <div className="flex flex-col gap-3 md:pr-7">
                <p className="text-muted-foreground">{step.body}</p>
                <p className="flex gap-2.5 font-semibold text-foreground">
                  <FileCheck className="mt-0.5 size-5 shrink-0 text-primary" aria-hidden />
                  {step.output}
                </p>
              </div>
            </li>
          ))}
        </ol>

        <div className="grid gap-4 lg:grid-cols-[1fr_25rem] lg:gap-6">
          <article className="flex flex-col gap-4 rounded-xl border bg-card p-6 md:p-9">
            <Badge variant="pretitle" className="self-start">
              {t("benchmark.status")}
            </Badge>
            <h3 className="text-foreground">{t("benchmark.title")}</h3>
            {(t.raw("benchmark.body") as string[]).map((paragraph) => (
              <p key={paragraph} className="text-muted-foreground">
                {paragraph}
              </p>
            ))}
            <div className="grid gap-x-8 gap-y-4 pt-4 md:grid-cols-[auto_1fr] md:pt-6">
              <ul className="order-last flex justify-between font-semibold text-foreground md:order-none md:flex-col">
                {levels.map((level, i) => {
                  const Icon = levelIcons[i];
                  return (
                    <li key={level} className="flex items-center gap-2">
                      <Icon className="size-4 shrink-0 text-primary" aria-hidden />
                      {level}
                    </li>
                  );
                })}
              </ul>
              <BenchmarkChart />
              <p className="text-sm text-muted-foreground md:col-start-2">
                {t("benchmark.caption")}
              </p>
            </div>
            <div className="mt-auto flex flex-col gap-3 pt-2 md:flex-row md:items-center">
              <span className="text-sm text-muted-foreground">{t("benchmark.periodsLabel")}</span>
              <ul className="flex flex-wrap gap-2">
                {periods.map((period, i) => (
                  <li
                    key={period}
                    className={cn(
                      "rounded-full px-3 py-1 text-sm font-semibold",
                      i === periods.length - 1
                        ? "bg-foreground text-background"
                        : "bg-cabana-light text-foreground"
                    )}
                  >
                    {period}
                  </li>
                ))}
              </ul>
            </div>
          </article>

          <article className="flex flex-col gap-4 rounded-xl bg-cabana-lime p-6 text-foreground md:p-9">
            <Badge className="self-start bg-card text-foreground uppercase hover:bg-card">
              {t("traditional.status")}
            </Badge>
            <h3>{t("traditional.title")}</h3>
            {(t.raw("traditional.body") as string[]).map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            <div className="mt-auto pt-6" aria-hidden>
              <div className="grid grid-cols-3 pb-3 text-sm font-semibold">
                {months.map((month) => (
                  <span key={month}>{month}</span>
                ))}
              </div>
              {purchases.map(({ Icon, bar }, i) => (
                <div key={i} className="border-t border-foreground/25 py-2">
                  <div className={cn("flex h-7 items-center rounded-full bg-foreground px-2.5", bar)}>
                    <Icon className="size-4 text-cabana-green" />
                  </div>
                </div>
              ))}
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
