import { Quote, Route, UserRound } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { Badge } from "@/components/ui/badge";

export async function QuoteSection() {
  const [t, tCase] = await Promise.all([
    getTranslations("casoLondon.quote"),
    getTranslations("casoLondon"),
  ]);

  return (
    <section className="bg-cabana-light py-16 md:py-24">
      <div className="container grid gap-4 lg:grid-cols-[1fr_25rem] lg:gap-8">
        {/* Pending: once the client sends the quote, use figure + blockquote */}
        <div className="flex flex-col gap-6 rounded-xl border-2 border-dashed border-primary bg-card p-6 md:p-11">
          <div className="flex items-center justify-between">
            <Quote className="size-10 text-primary md:size-14" aria-hidden />
            <Badge className="uppercase">{tCase("pending")}</Badge>
          </div>
          <p className="text-2xl leading-snug font-medium text-foreground md:text-3xl md:leading-snug">
            {t("text")}
          </p>
          <p className="flex items-center gap-4 font-medium text-muted-foreground">
            <span className="flex size-12 items-center justify-center rounded-full bg-cabana-light md:size-14">
              <UserRound className="size-6 text-foreground" aria-hidden />
            </span>
            {t("author")}
          </p>
        </div>
        <div className="flex flex-col gap-6 rounded-xl bg-section-dark p-6 md:p-10 lg:justify-between">
          <Route className="size-10 text-cabana-green md:size-12" aria-hidden />
          <div className="flex flex-col gap-3">
            <h2 className="text-2xl text-white md:text-3xl">{t("nextTitle")}</h2>
            <p className="text-slate-300 md:text-lg">{t("nextBody")}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
