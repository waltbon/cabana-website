import { getTranslations } from "next-intl/server";
import { ArrowRight, UserCheck } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { FeatureItem } from "@/components/feature-item";

type Step = { title: string; body: string };

/** How a real modernization happens: three steps plus the principle (design: CH-inicio-v3). */
export async function MethodSection() {
  const [tMethod, tPrinciple] = await Promise.all([
    getTranslations("inicio.method"),
    getTranslations("inicio.principle"),
  ]);
  const steps = tMethod.raw("steps") as Step[];

  return (
    <section className="bg-background py-16 md:py-24">
      <div className="container flex flex-col gap-12 md:gap-16">
        <div className="grid gap-10 lg:grid-cols-2 lg:items-center lg:gap-20">
          <div className="flex flex-col gap-4">
            <h2 className="text-foreground">{tMethod("title")}</h2>
            <p className="text-lg text-muted-foreground">{tMethod("intro")}</p>
          </div>
          <div className="order-last flex flex-col gap-4 rounded-xl bg-section-dark p-6 md:p-10 lg:order-none">
            <UserCheck className="size-7 text-cabana-green" aria-hidden />
            <h3 className="text-white">{tPrinciple("title")}</h3>
            <p className="text-slate-300">{tPrinciple("body")}</p>
            <Link
              href="/como-trabajamos"
              className="inline-flex items-center gap-2 self-start rounded-sm font-semibold text-cabana-green hover:underline focus-visible:ring-2 focus-visible:ring-ring"
            >
              {tPrinciple("link")}
              <ArrowRight className="size-4" aria-hidden />
            </Link>
          </div>
          <ol className="grid gap-8 md:grid-cols-3 lg:col-span-2">
            {steps.map((step, i) => (
              <li key={step.title}>
                <FeatureItem
                  variant="numbered"
                  number={String(i + 1).padStart(2, "0")}
                  title={step.title}
                  body={step.body}
                />
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
