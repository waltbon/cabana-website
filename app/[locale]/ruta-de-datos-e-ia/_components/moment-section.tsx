import { Fragment } from "react";
import {
  ArrowLeftRight,
  ChartColumn,
  Database,
  EqualNot,
  FileSpreadsheet,
  SearchCheck,
  Tags,
  TrendingUp,
  Truck,
} from "lucide-react";
import { getTranslations } from "next-intl/server";
import { trazoTags } from "@/components/ui/trazo";
import { SectionHeading } from "@/components/section-heading";

type MomentItem = { title: string; body: string };

/** Same order as `moment.items`: sources that disagree, plans that compete. */
const drawings = [
  { icons: [Database, FileSpreadsheet, ChartColumn], Between: EqualNot },
  { icons: [TrendingUp, Truck, Tags], Between: ArrowLeftRight },
];

export async function MomentSection() {
  const t = await getTranslations("rutaDatosIa.moment");
  const items = t.raw("items") as MomentItem[];

  return (
    <section className="bg-background py-16 md:py-24">
      <div className="container flex flex-col gap-8 md:gap-12">
        <SectionHeading eyebrow={t("eyebrow")}>
          <h2 className="max-w-3xl text-foreground">{t.rich("title", trazoTags)}</h2>
          <p className="text-lg text-muted-foreground">{t("intro")}</p>
        </SectionHeading>
        <div>
          <ul className="grid gap-4 md:grid-cols-2 md:gap-8">
            {items.map((item, i) => {
              const { icons, Between } = drawings[i];
              return (
                <li
                  key={item.title}
                  className="flex flex-col gap-5 rounded-xl border bg-section-light p-6 md:gap-7 lg:p-10"
                >
                  <div className="flex items-center gap-2 md:gap-3" aria-hidden>
                    {icons.map((Icon, j) => (
                      <Fragment key={j}>
                        {j > 0 && <Between className="size-5 shrink-0 text-primary lg:size-6" />}
                        <span className="flex size-14 items-center justify-center rounded-xl border-2 border-foreground bg-card lg:size-18">
                          <Icon className="size-6 lg:size-7.5" />
                        </span>
                      </Fragment>
                    ))}
                  </div>
                  <div className="flex flex-col gap-2">
                    <h3 className="text-foreground">{item.title}</h3>
                    <p className="text-[17px] text-muted-foreground md:text-lg">{item.body}</p>
                  </div>
                </li>
              );
            })}
          </ul>
          {/* Lines from the center of each card down to the shared conclusion */}
          <div className="relative h-9 md:h-14" aria-hidden>
            <span className="absolute top-0 right-[calc(25%-0.5rem)] left-[calc(25%-0.5rem)] hidden h-8 rounded-b-xl border-2 border-t-0 border-foreground md:block" />
            <span className="absolute bottom-0 left-1/2 h-full w-0.5 -translate-x-1/2 bg-foreground md:h-6" />
          </div>
          <div className="flex flex-col gap-4 rounded-xl bg-section-dark p-6 md:flex-row md:items-center md:gap-6 md:px-10 md:py-8">
            <span className="flex size-12 shrink-0 items-center justify-center rounded-full bg-cabana-green">
              <SearchCheck className="size-6 text-cabana-dark" aria-hidden />
            </span>
            <p className="text-xl font-semibold text-white md:text-2xl">{t("outro")}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
