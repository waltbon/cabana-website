import { Link } from "@/i18n/navigation";
import { Button } from "@/components/ui/button";
import { Download } from "lucide-react";
import { getLocale, getTranslations } from "next-intl/server";
import { getGuide } from "@/lib/service-guides";
import { GuideDownloadLink } from "@/components/service-guide/guide-download-link";

export async function FinalCTASection() {
  const t = await getTranslations("aiFirstMove.cta");
  const guide = getGuide("ai-first-move", await getLocale());

  return (
    <section id="contact" className="bg-background px-4 py-12 md:py-24">
      <div className="container">
        <div className="flex flex-col items-center gap-6 rounded-xl bg-section-dark px-6 py-14 text-center md:py-24">
          <h2 className="text-gradient-cabana-light text-3xl md:text-5xl max-w-3xl">
            {t("title")}
          </h2>
          <p className="text-lg text-slate-300 max-w-2xl">{t("body")}</p>
          <Button asChild size="lg" className="w-full sm:w-auto">
            <Link href="/contact?interes=ai-first-move">
              {t("button")}
            </Link>
          </Button>
          {guide && (
            <GuideDownloadLink
              guide="ai-first-move"
              href={guide.href}
              section="cierre"
              className="inline-flex min-h-11 items-center gap-2 rounded-sm px-2 font-semibold text-cabana-green hover:underline focus-visible:ring-2 focus-visible:ring-ring"
            >
              <Download className="size-4" aria-hidden />
              {t("guideLink")}
            </GuideDownloadLink>
          )}
        </div>
      </div>
    </section>
  );
}
