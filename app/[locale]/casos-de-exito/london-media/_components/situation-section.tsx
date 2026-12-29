import { Fragment } from "react";
import { Database, Lock, TriangleAlert } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { SectionHeading } from "@/components/section-heading";
import { trazoTags } from "@/components/ui/trazo";
import { cn } from "@/lib/utils";

type Item = { title: string; body: string };

/** Same order as `situation.items`. */
const icons = [Database, TriangleAlert, Lock];

const rowNumber =
  "flex items-center justify-center border-t border-r bg-section-light text-sm text-muted-foreground";

/** Filler cell: a formula error or a bar in place of a value. Decorative. */
function FillerCell({ value, className }: { value: string; className?: string }) {
  return (
    <div className={cn("flex h-10 items-center border-t px-5 lg:h-12 lg:px-7", className)}>
      {value.startsWith("#") ? (
        <span className="font-medium text-destructive">{value}</span>
      ) : (
        <span className={cn("h-2.5 rounded-full bg-cabana-light", value)} />
      )}
    </div>
  );
}

/** Desktop rows around the row that holds the text (row 2). */
const fillerRows = {
  1: ["w-44", "#REF!", "w-36"],
  3: ["#N/A", "w-48", "w-28"],
  4: ["w-36", "w-28", "#REF!"],
};

/** Mobile: one filler row after each item. */
const mobileFillers = ["#REF!", "w-40", "#N/A"];

function FillerRow({ row }: { row: keyof typeof fillerRows }) {
  return (
    <div className="hidden lg:contents" aria-hidden>
      <div className={rowNumber}>{row}</div>
      {fillerRows[row].map((value, i) => (
        <FillerCell key={i} value={value} className={i > 0 ? "border-l" : undefined} />
      ))}
    </div>
  );
}

/** The consequences are shown inside the spreadsheet that caused them. */
export async function SituationSection() {
  const t = await getTranslations("casoLondon.situation");
  const items = t.raw("items") as Item[];

  return (
    <section id="situacion" className="scroll-mt-14 bg-background py-16 md:py-24">
      <div className="container flex flex-col gap-8 md:gap-12">
        <SectionHeading eyebrow={t("eyebrow")}>
          <h2 className="max-w-2xl text-foreground">{t.rich("title", trazoTags)}</h2>
          <p className="max-w-3xl text-lg text-muted-foreground">{t("intro")}</p>
        </SectionHeading>
        <div className="grid grid-cols-[2.25rem_1fr] overflow-hidden rounded-xl border-2 border-foreground lg:grid-cols-[3.5rem_repeat(3,1fr)]">
          <div className="border-r bg-section-light" aria-hidden />
          {["A", "B", "C"].map((column, i) => (
            <div
              key={column}
              className={cn(
                "flex h-8 items-center justify-center bg-section-light text-sm font-medium text-muted-foreground lg:h-10",
                i > 0 && "hidden border-l lg:flex"
              )}
              aria-hidden
            >
              {column}
            </div>
          ))}
          <FillerRow row={1} />
          <div className={cn(rowNumber, "hidden lg:flex")} aria-hidden>
            2
          </div>
          {items.map((item, i) => {
            const Icon = icons[i];
            const isSelected = i === 1;
            return (
              <Fragment key={item.title}>
                <div className={cn(rowNumber, "lg:hidden")} aria-hidden>
                  {i * 2 + 1}
                </div>
                <div
                  className={cn(
                    "flex flex-col gap-3 border-t px-5 py-5 lg:px-7 lg:py-8",
                    i > 0 && "lg:border-l",
                    isSelected && "outline-3 -outline-offset-3 outline-primary"
                  )}
                >
                  <Icon className="size-6 text-primary lg:size-7" aria-hidden />
                  <h3 className="text-xl leading-7 text-foreground md:text-2xl">{item.title}</h3>
                  <p className="text-muted-foreground">{item.body}</p>
                </div>
                <div className="contents lg:hidden" aria-hidden>
                  <div className={rowNumber}>{i * 2 + 2}</div>
                  <FillerCell value={mobileFillers[i]} />
                </div>
              </Fragment>
            );
          })}
          <FillerRow row={3} />
          <FillerRow row={4} />
        </div>
      </div>
    </section>
  );
}
