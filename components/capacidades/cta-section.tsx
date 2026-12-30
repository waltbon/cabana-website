import { Link } from "@/i18n/navigation";
import { Button } from "@/components/ui/button";
import { Download } from "lucide-react";
import { getLocale, getTranslations } from "next-intl/server";
import { cn } from "@/lib/utils";
import { ServiceLink } from "@/components/service-link";
import { GuideDownloadLink } from "@/components/service-guide/guide-download-link";
import { getGuide, type GuideId } from "@/lib/service-guides";

/** Dark closing CTA block; `namespace` points at a { title, body, button } message group. */
export async function CTASection({
  namespace = "capacidades.cta",
  href,
  guide,
  className,
}: {
  namespace?: string;
  /** Internal service page; without it the button opens the calendar */
  href?: string;
  /** Adds the download link of this guide; needs `guideLink` in the message group */
  guide?: GuideId;
  /** Overrides the section background (default `bg-background`) */
  className?: string;
}) {
  const t = await getTranslations(namespace);
  const guideData = guide && getGuide(guide, await getLocale());

  return (
    <section
      id="contact"
      className={cn("bg-background px-4 py-12 md:py-24", className)}
    >
      <div className="container">
        <div className="flex flex-col items-center gap-6 rounded-xl bg-section-dark px-6 py-14 text-center md:py-24">
          <h2 className="text-gradient-cabana-light text-3xl md:text-5xl max-w-3xl">
            {t("title")}
          </h2>
          <p className="text-lg text-slate-300 max-w-2xl">{t("body")}</p>
          <Button asChild size="lg" className="w-full sm:w-auto">
            {href ? (
              <ServiceLink href={href}>{t("button")}</ServiceLink>
            ) : (
              <Link href="/contact?interes=area">
                {t("button")}
              </Link>
            )}
          </Button>
          {guide && guideData && (
            <GuideDownloadLink
              guide={guide}
              href={guideData.href}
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
