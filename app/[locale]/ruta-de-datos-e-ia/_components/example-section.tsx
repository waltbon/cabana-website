import { Check, Info, Pause, Search, Wrench } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { trazoTags } from "@/components/ui/trazo";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { ResultCard } from "./result-card";
import { SectionHeading } from "@/components/section-heading";

type ExampleItem = { question: string; result: string; reason: string };

/** Same order as `example.items`: supported, needs fixes, not now, no evidence. */
const results = [
  { Icon: Check, className: "border-transparent bg-cabana-green" },
  { Icon: Wrench, className: "border-transparent bg-cabana-lime" },
  { Icon: Pause, className: "border-transparent bg-cabana-light" },
  { Icon: Search, className: "border-dashed border-foreground bg-card" },
];

export async function ExampleSection() {
  const t = await getTranslations("rutaDatosIa.example");
  const columns = t.raw("columns") as string[];
  const items = t.raw("items") as ExampleItem[];

  return (
    <section id="ejemplo" className="scroll-mt-14 bg-section-light py-16 md:py-24">
      <div className="container flex flex-col gap-8 md:gap-12">
        <SectionHeading eyebrow={t("eyebrow")}>
          <h2 className="max-w-2xl text-foreground">{t.rich("title", trazoTags)}</h2>
          <Badge variant="outline" className="gap-2 self-start bg-card px-3 py-1 md:text-sm">
            <Info className="size-3.5 shrink-0 text-primary" aria-hidden />
            {t("label")}
          </Badge>
          <p className="max-w-3xl text-[17px] text-muted-foreground md:text-lg">{t("intro")}</p>
        </SectionHeading>

        {/* On mobile the cells of each row stack. The roles keep the table semantics
            that browsers drop when the display of a table element changes. */}
        <div className="overflow-hidden rounded-xl border bg-card">
          <table role="table" className="block w-full text-left md:table">
            <thead role="rowgroup" className="sr-only md:not-sr-only md:table-header-group">
              <tr role="row" className="bg-section-dark">
                {columns.map((column) => (
                  <th
                    key={column}
                    role="columnheader"
                    scope="col"
                    className="px-4 py-3.5 text-sm font-semibold text-white first:pl-8 last:pr-8"
                  >
                    {column}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody role="rowgroup" className="block divide-y md:table-row-group">
              {items.map((item, i) => {
                const { Icon, className } = results[i];
                return (
                  <tr
                    key={item.question}
                    role="row"
                    className="flex flex-col items-start gap-3 p-6 md:table-row"
                  >
                    <th
                      role="rowheader"
                      scope="row"
                      className="text-lg leading-snug font-semibold text-foreground md:w-[36%] md:py-6 md:pr-4 md:pl-8"
                    >
                      {item.question}
                    </th>
                    <td role="cell" className="md:px-4 md:py-6">
                      <span
                        className={cn(
                          "inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-sm font-semibold text-foreground lg:whitespace-nowrap",
                          className
                        )}
                      >
                        <Icon className="size-4 shrink-0" aria-hidden />
                        {item.result}
                      </span>
                    </td>
                    <td
                      role="cell"
                      className="text-muted-foreground md:w-[36%] md:py-6 md:pr-8 md:pl-4"
                    >
                      {item.reason}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        <ResultCard />

        <div className="grid gap-5 md:grid-cols-2 md:gap-16">
          <p className="text-xl font-semibold text-foreground md:text-2xl">{t("outcome")}</p>
          <p className="text-muted-foreground">{t("note")}</p>
        </div>
      </div>
    </section>
  );
}
