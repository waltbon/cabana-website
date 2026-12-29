import { trazoTags } from "@/components/ui/trazo";
import { Badge } from "@/components/ui/badge";
import { CircleCheck, CircleHelp, CirclePause, Info, Wrench } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { ResultCard } from "./result-card";
import { SectionHeading } from "./section-heading";

type ExampleItem = { question: string; result: string; reason: string };

/** Same order as `example.items`: supported, needs fixes, not now, no evidence. */
const resultIcons = [CircleCheck, Wrench, CirclePause, CircleHelp];

export async function ExampleSection() {
  const t = await getTranslations("rutaDatosIa.example");
  const columns = t.raw("columns") as string[];
  const items = t.raw("items") as ExampleItem[];

  return (
    <section id="ejemplo" className="bg-section-light py-16 md:py-24 scroll-mt-14">
      <div className="container flex flex-col gap-10">
        <div className="flex max-w-3xl flex-col gap-5">
          <SectionHeading eyebrow={t("eyebrow")}>
            <h2 className="text-foreground">{t.rich("title", trazoTags)}</h2>
          </SectionHeading>
          <Badge variant="outline" className="self-start bg-card text-sm">
            {t("label")}
          </Badge>
          <p className="text-lg text-muted-foreground">{t("intro")}</p>
        </div>

        {/* On mobile each row becomes a card. The roles keep the table semantics
            that browsers drop when the display of a table element changes. */}
        <table role="table" className="block w-full text-left md:table md:overflow-hidden md:rounded-xl md:bg-card">
          <thead role="rowgroup" className="sr-only md:not-sr-only md:table-header-group">
            <tr role="row" className="md:border-b">
              {columns.map((column) => (
                <th
                  key={column}
                  role="columnheader"
                  scope="col"
                  className="px-6 py-4 text-sm font-semibold text-muted-foreground"
                >
                  {column}
                </th>
              ))}
            </tr>
          </thead>
          <tbody role="rowgroup" className="flex flex-col gap-4 md:table-row-group">
            {items.map((item, i) => {
              const Icon = resultIcons[i];
              return (
                <tr
                  key={item.question}
                  role="row"
                  className="flex flex-col gap-4 rounded-xl border bg-card p-6 md:table-row md:rounded-none md:border-0 md:border-b md:p-0 md:last:border-b-0"
                >
                  <th
                    role="rowheader"
                    scope="row"
                    className="text-lg font-semibold text-foreground md:w-1/3 md:px-6 lg:w-2/5 md:py-5"
                  >
                    {item.question}
                  </th>
                  <td role="cell" className="md:w-1/3 md:px-6 md:py-5 lg:w-auto">
                    <span className="flex items-center gap-2 font-semibold text-foreground lg:whitespace-nowrap">
                      <Icon className="size-5 shrink-0 text-primary" aria-hidden />
                      {item.result}
                    </span>
                  </td>
                  <td role="cell" className="text-muted-foreground md:px-6 md:py-5">
                    <span className="block text-sm font-semibold md:hidden" aria-hidden>
                      {columns[2]}
                    </span>
                    {item.reason}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>

        <ResultCard />

        <div className="flex flex-col gap-5">
          <p className="max-w-3xl text-xl font-semibold text-foreground">{t("outcome")}</p>
          <p className="flex items-start gap-2.5 text-sm text-muted-foreground">
            <Info className="mt-0.5 size-4 shrink-0" aria-hidden />
            {t("note")}
          </p>
        </div>
      </div>
    </section>
  );
}
