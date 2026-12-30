import { trazoTags } from "@/components/ui/trazo";
import Image from "next/image";
import { getTranslations } from "next-intl/server";
import { ArrowRight, ArrowUpRight, CalendarRange, UserCheck } from "lucide-react";
import { ServiceLink } from "@/components/service-link";
import { cn } from "@/lib/utils";

type Service = {
  door: string;
  name: string;
  summary: string;
  facts: string[];
  cta: string;
  href: string;
};

const factIcons = [CalendarRange];

/** Card themes, in item order: light for Ruta de Datos e IA, brand blue for AI First Move. */
const themes = [
  {
    card: "bg-cabana-light text-cabana-dark",
    muted: "text-slate-700",
    accent: "text-cabana-blue",
    button: "bg-cabana-blue text-white",
    hover: "hover:ring-cabana-blue",
    image: "/ruta-ai/roadmap.webp",
  },
  {
    card: "bg-cabana-blue text-white",
    muted: "text-cabana-light",
    accent: "text-cabana-green",
    button: "bg-white text-cabana-blue",
    hover: "hover:ring-cabana-green",
    image: "/ai-first-move/roadmap-on-blue.webp",
  },
];

/**
 * The two services (#ia), each card fully clickable, and below them the AI
 * adoption principle (the section's one brand gradient).
 */
export async function AiSection() {
  const [t, tPrinciple, tServices] = await Promise.all([
    getTranslations("inicio.ai"),
    getTranslations("inicio.principle"),
    getTranslations("inicio.services"),
  ]);
  const items = tServices.raw("items") as Service[];

  return (
    <section id="ia" className="scroll-mt-20 bg-section-light py-16 md:py-24">
      <div className="container flex flex-col gap-10 md:gap-12">
        <div className="flex flex-col gap-4">
          <h2 className="text-foreground">{t.rich("title", trazoTags)}</h2>
          <p className="text-lg text-muted-foreground">{t("intro")}</p>
        </div>
        <div className="grid gap-6 md:grid-cols-2">
          {items.map((item, idx) => {
            const theme = themes[idx % themes.length];
            return (
              <article
                key={item.name}
                className={cn(
                  "group relative flex min-h-115 flex-col justify-between gap-10 rounded-xl p-7 ring-2 ring-transparent transition-all hover:shadow-xl focus-within:ring-ring focus-within:ring-offset-2 md:min-h-130 md:p-10",
                  theme.card,
                  theme.hover,
                )}
              >
                <div className="flex items-start justify-between gap-4">
                  <span className={cn("font-semibold", theme.accent)}>{item.door}</span>
                  <ArrowUpRight
                    className="size-7 shrink-0 transition-transform motion-safe:group-hover:translate-x-1 motion-safe:group-hover:-translate-y-1"
                    aria-hidden
                  />
                </div>
                {theme.image && (
                  <Image
                    src={theme.image}
                    alt=""
                    width={2000}
                    height={1116}
                    sizes="(min-width: 768px) 552px, 100vw"
                    className="w-full rounded-lg"
                  />
                )}
                <div className="flex flex-col gap-4">
                  <h3 className="text-4xl font-bold leading-tight md:text-5xl">{item.name}</h3>
                  <p className={cn("text-lg", theme.muted)}>{item.summary}</p>
                  <ul className="flex flex-col gap-2 py-2">
                    {item.facts.map((fact, i) => {
                      const Icon = factIcons[i];
                      return (
                        <li key={fact} className="flex items-center gap-3">
                          <Icon className={cn("size-5 shrink-0", theme.accent)} aria-hidden />
                          {fact}
                        </li>
                      );
                    })}
                  </ul>
                  {/* Stretched link: the whole card takes the visitor to the service */}
                  <ServiceLink
                    href={item.href}
                    className={cn(
                      "inline-flex min-h-12 items-center justify-center gap-2 rounded-md px-6 font-semibold after:absolute after:inset-0 after:rounded-xl focus-visible:outline-none sm:self-start",
                      theme.button,
                    )}
                  >
                    {item.cta}
                    <ArrowRight className="size-4" aria-hidden />
                  </ServiceLink>
                </div>
              </article>
            );
          })}
        </div>
        <div className="flex flex-col gap-4 rounded-xl bg-linear-to-tr from-cabana-green to-[#c6f590] p-6 text-cabana-dark md:flex-row md:items-start md:gap-8 md:p-10">
          <UserCheck className="size-10 shrink-0" aria-hidden />
          <div className="flex flex-col gap-3">
            <h3 className="text-cabana-dark">{tPrinciple("title")}</h3>
            <p className="text-lg">{tPrinciple("body")}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
