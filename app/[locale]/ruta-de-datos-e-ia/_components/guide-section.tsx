import { trazoTags } from "@/components/ui/trazo";
import { Button } from "@/components/ui/button";
import { Download } from "lucide-react";
import { getLocale, getTranslations } from "next-intl/server";
import { getGuideHref } from "./guide";
import { GuideDownloadLink } from "./guide-download-link";

export async function GuideSection() {
  const href = getGuideHref(await getLocale());
  if (!href) return null;

  const t = await getTranslations("rutaDatosIa.guide");

  return (
    <section className="bg-background py-16 md:py-24">
      <div className="container">
        <div className="flex flex-col gap-8 rounded-xl border bg-card p-6 md:p-10 lg:flex-row lg:items-center lg:justify-between lg:gap-16">
          <div className="flex max-w-2xl flex-col gap-4">
            <h2 className="text-foreground">{t.rich("title", trazoTags)}</h2>
            <p className="text-lg text-muted-foreground">{t("body")}</p>
          </div>
          <div className="flex shrink-0 flex-col gap-3">
            <Button asChild variant="outline" size="lg" className="w-full gap-2 sm:w-auto">
              <GuideDownloadLink href={href} section="guia">
                <Download className="size-4" aria-hidden />
                {t("button")}
              </GuideDownloadLink>
            </Button>
            <p className="text-sm text-muted-foreground">{t("note")}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
