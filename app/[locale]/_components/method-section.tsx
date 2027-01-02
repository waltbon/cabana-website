import { trazoTags } from "@/components/ui/trazo";
import { getLocale, getTranslations } from "next-intl/server";
import { localizedHref } from "@/lib/localized-paths";
import {
  ArrowRight,
  Blocks,
  GraduationCap,
  MessagesSquare,
  type LucideIcon,
} from "lucide-react";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils";

type Step = { title: string; body: string };

const STEP_ICONS: LucideIcon[] = [MessagesSquare, Blocks, GraduationCap];

/**
 * How a real modernization happens: header with the link to Cómo trabajamos on
 * top, three steps below with a progress bar that fills step by step.
 */
export async function MethodSection() {
  const locale = await getLocale();
  const t = await getTranslations("inicio.method");
  const steps = t.raw("steps") as Step[];

  return (
    <section className="bg-section-dark py-16 md:py-24">
      <div className="container flex flex-col gap-6 md:gap-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between md:gap-12">
          <div className="flex flex-col gap-4">
            <h2 className="text-white">{t.rich("title", trazoTags)}</h2>
            <p className="text-lg text-slate-300">{t("intro")}</p>
          </div>
          <Link
            href={localizedHref("/como-trabajamos", locale)}
            className="inline-flex shrink-0 items-center gap-2 self-start rounded-sm font-semibold text-cabana-green hover:underline focus-visible:ring-2 focus-visible:ring-ring md:self-auto"
          >
            {t("link")}
            <ArrowRight className="size-4" aria-hidden />
          </Link>
        </div>

        <ol className="grid gap-6 md:grid-cols-3 md:gap-8">
          {steps.map((step, i) => {
            const Icon = STEP_ICONS[i] ?? Blocks;
            return (
              <li
                key={step.title}
                className="flex flex-col gap-6 rounded-xl border border-white/10 bg-white/5 p-6 md:p-8"
              >
                <div className="flex items-center justify-between">
                  <span className="flex size-12 items-center justify-center rounded-full bg-cabana-navy text-cabana-green">
                    <Icon className="size-5" aria-hidden />
                  </span>
                  <span className="text-6xl font-bold leading-none text-white/10" aria-hidden>
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </div>
                <div className="grid grid-cols-3 gap-2" aria-hidden>
                  {steps.map((_, j) => (
                    <span
                      key={j}
                      className={cn("h-1 rounded-full", j <= i ? "bg-cabana-green" : "bg-white/10")}
                    />
                  ))}
                </div>
                <div className="flex flex-col gap-3">
                  <h3 className="text-white">{step.title}</h3>
                  <p className="text-slate-300">{step.body}</p>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
