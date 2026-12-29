import { trazoTags } from "@/components/ui/trazo";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { getTranslations } from "next-intl/server";
import { SectionHeading } from "./section-heading";

type Step = { label: string; title: string; body: string };

/** Each item reads "Rol: detalle" in the copy; the role is bolded in place
 * so the published text stays identical to it. */
function splitRole(item: string) {
  const i = item.indexOf(": ");
  return i === -1
    ? { role: "", body: item }
    : { role: item.slice(0, i + 1), body: item.slice(i + 1) };
}

/** How the work runs and, in the same block, the time it asks of the client's team. */
export async function ProcessSection() {
  const [t, tTime] = await Promise.all([
    getTranslations("rutaDatosIa.process"),
    getTranslations("rutaDatosIa.clientTime"),
  ]);
  const steps = t.raw("steps") as Step[];
  const roles = (tTime.raw("items") as string[]).map(splitRole);

  return (
    <section className="bg-section-dark py-16 md:py-24">
      <div className="container flex flex-col gap-12">
        <SectionHeading eyebrow={t("eyebrow")}>
          <h2 className="text-white max-w-3xl">{t.rich("title", trazoTags)}</h2>
        </SectionHeading>
        <ol className="grid gap-10 md:grid-cols-4 md:gap-8">
          {steps.map((step, i) => (
            <li key={step.label} className="flex flex-col gap-4">
              {/* The first step (preparation) happens before the 3 weeks of work */}
              <span
                className={cn(
                  "h-1 rounded-full",
                  i === 0 ? "bg-white/20" : "bg-cabana-green"
                )}
                aria-hidden
              />
              <Badge variant="green" className="self-start">
                {step.label}
              </Badge>
              <h3 className="text-white">{step.title}</h3>
              <p className="text-slate-300">{step.body}</p>
            </li>
          ))}
        </ol>
        <p className="text-lg font-medium text-cabana-green">{t("method")}</p>
        <div className="grid gap-6 border-t border-white/10 pt-12 lg:grid-cols-[25rem_1fr] lg:gap-20">
          <h3 className="text-white">{tTime.rich("title", trazoTags)}</h3>
          <div className="flex flex-col gap-5">
            <ul className="divide-y divide-white/10">
              {roles.map(({ role, body }) => (
                <li key={role + body} className="py-5 text-slate-300 first:pt-0">
                  <strong className="font-semibold text-white">{role}</strong>
                  {body}
                </li>
              ))}
            </ul>
            <p className="font-medium text-white">{tTime("outro")}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
