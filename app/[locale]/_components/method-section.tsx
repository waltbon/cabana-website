import { getTranslations } from "next-intl/server";
import {
  ArrowRight,
  Blocks,
  GraduationCap,
  MessagesSquare,
  UserCheck,
  type LucideIcon,
} from "lucide-react";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils";

type Step = { title: string; body: string };

const STEP_ICONS: LucideIcon[] = [MessagesSquare, Blocks, GraduationCap];

/**
 * How a real modernization happens: a three-step journey that ends in the
 * outcome (step 3, green) plus the principle as a closing band.
 * Design: CH-inicio-metodo/Inicio · Método (A, recorrido) and its mobile frame.
 */
export async function MethodSection() {
  const [tMethod, tPrinciple] = await Promise.all([
    getTranslations("inicio.method"),
    getTranslations("inicio.principle"),
  ]);
  const steps = tMethod.raw("steps") as Step[];

  return (
    <section className="bg-section-light py-16 md:py-24">
      <div className="container flex flex-col gap-12 md:gap-16">
        <div className="grid gap-4 lg:grid-cols-2 lg:items-end lg:gap-20">
          <h2 className="text-foreground">{tMethod("title")}</h2>
          <p className="text-lg text-muted-foreground">{tMethod("intro")}</p>
        </div>

        <ol className="grid gap-0 md:grid-cols-3 md:gap-6">
          {steps.map((step, i) => {
            const Icon = STEP_ICONS[i] ?? Blocks;
            const isLast = i === steps.length - 1;
            const isOutcome = isLast;
            return (
              <li key={step.title} className="flex gap-4 md:flex-col md:gap-6">
                {/* Node + connector: vertical on mobile, horizontal from md */}
                <div className="flex flex-col items-center md:flex-row md:items-center">
                  <span
                    className={cn(
                      "flex size-12 shrink-0 items-center justify-center rounded-full shadow-sm",
                      isOutcome ? "bg-cabana-green text-cabana-dark" : "bg-primary text-white",
                    )}
                  >
                    <Icon className="size-5" aria-hidden />
                  </span>
                  {!isLast && (
                    <span
                      aria-hidden
                      className={cn(
                        "w-px flex-1 md:-mr-6 md:h-px md:w-auto",
                        i === steps.length - 2
                          ? "bg-linear-to-b from-primary to-cabana-green md:bg-linear-to-r"
                          : "bg-primary",
                      )}
                    />
                  )}
                </div>
                <div
                  className={cn(
                    "flex flex-1 flex-col gap-3 rounded-xl border bg-card p-6 shadow-sm md:p-8",
                    !isLast && "mb-6 md:mb-0",
                  )}
                >
                  <span className="text-5xl font-bold leading-none text-cabana-light" aria-hidden>
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="text-foreground">{step.title}</h3>
                  <p className="text-muted-foreground">{step.body}</p>
                </div>
              </li>
            );
          })}
        </ol>

        <div className="flex flex-col gap-6 rounded-xl bg-section-dark p-6 md:flex-row md:items-center md:gap-8 md:p-10">
          <span className="flex size-16 shrink-0 items-center justify-center rounded-full bg-cabana-green text-cabana-dark">
            <UserCheck className="size-7" aria-hidden />
          </span>
          <div className="flex flex-1 flex-col gap-2">
            <h3 className="text-white">{tPrinciple("title")}</h3>
            <p className="text-slate-300">{tPrinciple("body")}</p>
          </div>
          <Link
            href="/como-trabajamos"
            className="inline-flex shrink-0 items-center gap-2 self-start rounded-sm font-semibold text-cabana-green hover:underline focus-visible:ring-2 focus-visible:ring-ring md:self-center"
          >
            {tPrinciple("link")}
            <ArrowRight className="size-4" aria-hidden />
          </Link>
        </div>
      </div>
    </section>
  );
}
