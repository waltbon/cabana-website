import { getTranslations } from "next-intl/server";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Link } from "@/i18n/navigation";
import { SpreadsheetsToPlatform } from "./spreadsheets-to-platform";

type Fact = { figure: string; text: string };

export async function HeroSection() {
  const [t, tMeta] = await Promise.all([
    getTranslations("casoLondon.hero"),
    getTranslations("casoLondon.meta"),
  ]);
  const facts = t.raw("facts") as Fact[];

  return (
    <section className="bg-section-dark">
      <div className="container flex flex-col gap-8 pt-10 pb-10 md:gap-14 md:pt-16 md:pb-16">
        <div className="grid items-center gap-8 lg:grid-cols-[1fr_26rem] xl:grid-cols-[1fr_33rem] lg:gap-10">
          <div className="flex flex-col gap-5 md:gap-6">
            <nav aria-label={tMeta("breadcrumbLabel")} className="text-sm text-slate-400">
              <ol className="flex flex-wrap gap-2">
                <li>
                  <Link href="/" className="hover:text-white hover:underline">
                    {tMeta("breadcrumbHome")}
                  </Link>
                </li>
                <li aria-hidden>/</li>
                <li>{tMeta("breadcrumbCases")}</li>
                <li aria-hidden>/</li>
                <li aria-current="page" className="text-slate-300">
                  {tMeta("breadcrumbCurrent")}
                </li>
              </ol>
            </nav>
            <Badge variant="pretitle" className="self-start">
              {t("eyebrow")}
            </Badge>
            <h1 className="text-4xl text-balance text-white md:text-[56px] md:leading-[1.08]">
              {t("title")}
            </h1>
            <p className="text-[17px] text-slate-300 md:text-lg">{t("subtitle")}</p>
            <Button asChild size="lg" className="mt-2 w-full sm:w-auto sm:self-start">
              <Link href="/contact">{t("cta")}</Link>
            </Button>
          </div>
          <div className="mx-auto w-full max-w-md lg:max-w-none">
            <SpreadsheetsToPlatform />
          </div>
        </div>
        <ul className="grid md:grid-cols-3 md:gap-8">
          {facts.map(({ figure, text }) => (
            <li
              key={figure}
              className="flex items-center gap-4 border-t border-white/20 py-5 text-white md:flex-col md:items-start md:gap-1 md:pt-6 md:pb-0 md:text-lg"
            >
              <strong className="w-14 shrink-0 text-[40px] leading-tight font-bold text-cabana-green md:w-auto md:text-5xl md:leading-tight">
                {figure}
              </strong>{" "}
              {text}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
