import { CalendarCheck, Compass, Database, Sparkles, UserCheck } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { trazoTags } from "@/components/ui/trazo";
import { SectionHeading } from "@/components/section-heading";

type Item = { title: string; body: string };

/** Same order as `team.items`. */
const roleIcons = [Compass, Database, Sparkles, CalendarCheck];

/** The three steps, who works on them and, apart, another AI solution already built. */
export async function ProcessSection() {
  const [t, tTeam] = await Promise.all([
    getTranslations("aiFirstMove.process"),
    getTranslations("aiFirstMove.team"),
  ]);
  const steps = t.raw("steps") as Item[];
  const roles = tTeam.raw("items") as Item[];

  return (
    <section className="bg-section-dark py-16 md:py-24">
      <div className="container flex flex-col gap-8 md:gap-12">
        <SectionHeading eyebrow={t("eyebrow")}>
          <h2 className="text-white">{t.rich("title", trazoTags)}</h2>
        </SectionHeading>
        <ol className="grid gap-6 lg:grid-cols-3 lg:gap-1">
          {steps.map((step, i) => (
            <li key={step.title} className="flex flex-col gap-2 lg:gap-6">
              <span
                className="flex h-9 items-center rounded-md bg-cabana-green px-4 font-bold text-cabana-dark lg:h-12"
                aria-hidden
              >
                {i + 1}
              </span>
              <div className="flex flex-col gap-2 pt-1 lg:pt-0 lg:pr-6">
                <h3 className="text-xl leading-7 text-white md:text-2xl">{step.title}</h3>
                <p className="text-slate-300 md:text-lg">{step.body}</p>
              </div>
            </li>
          ))}
        </ol>
        <div className="flex flex-col gap-6 border-t border-white/20 pt-8 md:pt-12">
          <div className="flex flex-col gap-2">
            <h3 className="text-2xl text-white md:text-3xl">{tTeam("title")}</h3>
            <p className="text-slate-300 md:text-lg">{tTeam("intro")}</p>
          </div>
          <ul className="grid gap-3 md:grid-cols-2 md:gap-4 lg:grid-cols-4">
            {roles.map((role, i) => {
              const Icon = roleIcons[i];
              return (
                <li key={role.title} className="flex flex-col gap-3 rounded-xl bg-cabana-dark-2 p-6">
                  <Icon className="size-6 text-cabana-green" aria-hidden />
                  <h4 className="text-lg leading-6 font-semibold text-white normal-case tracking-normal">{role.title}</h4>
                  <p className="text-slate-300">{role.body}</p>
                </li>
              );
            })}
          </ul>
          <p className="flex items-center gap-3 font-semibold text-white md:text-lg">
            <UserCheck className="size-6 shrink-0 text-cabana-green" aria-hidden />
            {tTeam("continuity")}
          </p>
        </div>
        <div className="grid gap-3 rounded-xl bg-card p-6 lg:grid-cols-[21rem_1fr] lg:items-center lg:gap-12 lg:px-10 lg:py-8">
          <h3 className="text-xl leading-7 text-foreground md:text-2xl">{tTeam("proofTitle")}</h3>
          <p className="text-foreground md:text-lg">{tTeam("proof")}</p>
        </div>
      </div>
    </section>
  );
}
