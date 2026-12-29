import {
  CalendarDays,
  ChartColumn,
  Image as ImageIcon,
  Megaphone,
  Monitor,
  Newspaper,
  Radio,
  Smartphone,
  Sparkles,
  Tv,
  Users,
} from "lucide-react";
import { getTranslations } from "next-intl/server";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

const stageIcons = [Users, CalendarDays, ImageIcon, ChartColumn];
const sidebarIcons = [...stageIcons, Sparkles];

const plan = [
  { Icon: Megaphone, bar: "ml-0 w-[45%] bg-primary" },
  { Icon: Tv, bar: "ml-[19%] w-[53%] bg-cabana-green" },
  { Icon: Radio, bar: "ml-[8%] w-[31%] bg-cabana-lime" },
  { Icon: Smartphone, bar: "ml-[41%] w-[49%] bg-primary" },
  { Icon: Newspaper, bar: "ml-[27%] w-[39%] bg-cabana-green", desktopOnly: true },
  { Icon: Monitor, bar: "ml-[4%] w-[62%] bg-cabana-lime", desktopOnly: true },
];

/**
 * Drawn stand-in for the platform. Replace it with a real screenshot once the
 * client authorizes one.
 */
export async function PlatformPreview() {
  const [t, tCase] = await Promise.all([
    getTranslations("casoLondon.built.platform"),
    getTranslations("casoLondon"),
  ]);
  const stages = t.raw("stages") as string[];

  return (
    <div className="flex h-full flex-col overflow-hidden rounded-tl-xl bg-card">
      <div className="flex flex-col gap-2 bg-cabana-light px-4 py-3 text-sm font-medium text-foreground sm:flex-row sm:items-center sm:gap-3 sm:px-5">
        <span className="hidden gap-2 sm:flex" aria-hidden>
          {[0, 1, 2].map((dot) => (
            <span key={dot} className="size-2.5 rounded-full bg-foreground" />
          ))}
        </span>
        <Badge className="self-start uppercase sm:ml-3 sm:self-auto">{tCase("pending")}</Badge>
        {t("pendingText")}
      </div>
      <div className="flex grow" aria-hidden>
        <div className="hidden w-18 flex-col items-center gap-8 border-r bg-section-light pt-8 sm:flex">
          {sidebarIcons.map((Icon, i) => (
            <Icon
              key={i}
              className={cn("size-6", i === 1 ? "text-primary" : "text-muted-foreground")}
            />
          ))}
        </div>
        <div className="flex grow flex-col gap-3 p-4 sm:p-7">
          <div className="grid grid-cols-4 gap-1">
            {stages.map((stage, i) => {
              const Icon = stageIcons[i];
              return (
                <span
                  key={stage}
                  className={cn(
                    "flex h-10 items-center justify-center rounded-md text-sm font-medium text-foreground",
                    i < 2 ? "bg-cabana-green" : "bg-cabana-light"
                  )}
                >
                  <Icon className="size-4.5 sm:hidden" />
                  <span className="hidden sm:inline">{stage}</span>
                </span>
              );
            })}
          </div>
          <div className="flex grow flex-col divide-y">
            {plan.map(({ Icon, bar, desktopOnly }, i) => (
              <div
                key={i}
                className={cn(
                  "flex min-h-11 grow items-center gap-3 sm:min-h-14 sm:gap-5",
                  desktopOnly && "hidden sm:flex"
                )}
              >
                <Icon className="size-5 shrink-0 text-foreground" />
                <span className="grow">
                  <span className={cn("block h-4 rounded-full sm:h-5", bar)} />
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
