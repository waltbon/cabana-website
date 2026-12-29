import {
  AppWindow,
  ArrowDown,
  ChartColumn,
  Megaphone,
  MessageCircle,
  Upload,
  Workflow,
  type LucideIcon,
} from "lucide-react";
import { getTranslations } from "next-intl/server";
import { cn } from "@/lib/utils";

type Part = { title: string; body: string };

/** Same order as `architecture.sources` and `architecture.outputs`. */
const sourceIcons = [Megaphone, AppWindow, Upload];
const outputIcons = [ChartColumn, MessageCircle];

/**
 * Cards on one side of the diagram. On desktop, a line leaves each card and the
 * vertical one joins them, from the center of the first to the center of the last.
 */
function PartList({
  title,
  parts,
  icons,
  side,
}: {
  title: string;
  parts: Part[];
  icons: LucideIcon[];
  side: "left" | "right";
}) {
  return (
    <div className="flex flex-col gap-3">
      <h3 className="text-base leading-6 text-foreground">{title}</h3>
      <ul className="flex flex-col gap-3">
        {parts.map((part, i) => {
          const Icon = icons[i];
          return (
            <li
              key={part.title}
              className={cn(
                "relative flex flex-col gap-2 rounded-xl border bg-card p-5",
                "lg:before:absolute lg:before:-top-[7px] lg:before:-bottom-[7px] lg:before:w-0.5 lg:before:bg-foreground",
                "lg:after:absolute lg:after:top-1/2 lg:after:h-0.5 lg:after:w-7 lg:after:-translate-y-1/2 lg:after:bg-foreground",
                "lg:first:before:top-1/2 lg:last:before:bottom-1/2",
                side === "left"
                  ? "lg:before:-right-7 lg:after:-right-7"
                  : "lg:before:-left-7 lg:after:-left-7"
              )}
            >
              <h4 className="flex items-center gap-3 text-base font-semibold text-foreground normal-case">
                <Icon className="size-5 shrink-0 text-primary" aria-hidden />
                {part.title}
              </h4>
              <p className="text-sm text-muted-foreground">{part.body}</p>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

/** Joins the layers with the vertical line of each side; an arrow on mobile. */
function Connector({ side }: { side: "left" | "right" }) {
  return (
    <div className="flex justify-center self-center lg:block" aria-hidden>
      <ArrowDown className="size-6 text-primary lg:hidden" />
      <span
        className={cn("hidden h-0.5 w-7 bg-foreground lg:block", side === "left" && "ml-auto")}
      />
    </div>
  );
}

export async function ArchitectureDiagram() {
  const t = await getTranslations("casoLondon.architecture");
  const layers = t.raw("layers") as Part[];

  return (
    <div className="grid gap-5 bg-section-light max-lg:bg-transparent lg:grid-cols-[13.5rem_3.5rem_1fr_3.5rem_13.5rem] xl:grid-cols-[17rem_3.5rem_1fr_3.5rem_16rem] lg:items-center lg:gap-0 lg:rounded-xl lg:border lg:p-6 xl:p-9">
      <PartList
        title={t("sourcesTitle")}
        parts={t.raw("sources") as Part[]}
        icons={sourceIcons}
        side="left"
      />
      <Connector side="left" />
      <div className="flex flex-col gap-4 rounded-xl bg-section-dark p-5 md:p-7">
        <h3 className="text-xl leading-7 text-white">{t("layersTitle")}</h3>
        <ol className="flex flex-col gap-3">
          {layers.map((layer, i) => (
            <li
              key={layer.title}
              className={cn(
                "flex gap-4 rounded-md border bg-section-dark-2 p-4",
                i === layers.length - 1 ? "border-cabana-green" : "border-white/10"
              )}
            >
              <span className="font-bold text-cabana-green" aria-hidden>
                {i + 1}
              </span>
              <div className="flex flex-col gap-1">
                <h4 className="text-base font-semibold text-white normal-case">{layer.title}</h4>
                <p className="text-sm text-slate-300">{layer.body}</p>
              </div>
            </li>
          ))}
        </ol>
        <p className="flex gap-3 text-sm text-white">
          <Workflow className="size-5 shrink-0 text-cabana-green" aria-hidden />
          {t("layersNote")}
        </p>
      </div>
      <Connector side="right" />
      <PartList
        title={t("outputsTitle")}
        parts={t.raw("outputs") as Part[]}
        icons={outputIcons}
        side="right"
      />
    </div>
  );
}
