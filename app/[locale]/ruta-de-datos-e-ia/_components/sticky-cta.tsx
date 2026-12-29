import { Link } from "@/i18n/navigation";
import { Button } from "@/components/ui/button";
import { Download } from "lucide-react";
import { getLocale, getTranslations } from "next-intl/server";
import { getGuideHref } from "./guide";
import { GuideDownloadLink } from "./guide-download-link";
import { StickyBar } from "./sticky-bar";

/** Main action always at hand on phones, next to the guide when there is one. */
export async function StickyCTA() {
  const [t, tGuide, locale] = await Promise.all([
    getTranslations("rutaDatosIa.cta"),
    getTranslations("rutaDatosIa.guide"),
    getLocale(),
  ]);
  const guideHref = getGuideHref(locale);

  return (
    <StickyBar afterId="portada" untilId="contact">
      {guideHref && (
        <Button
          asChild
          variant="outline"
          className="h-12 flex-1 gap-2 border-foreground px-2 font-semibold"
        >
          <GuideDownloadLink href={guideHref} section="barra">
            <Download className="size-4 shrink-0 max-[359px]:hidden" aria-hidden />
            {tGuide("button")}
          </GuideDownloadLink>
        </Button>
      )}
      <Button asChild className="h-12 flex-1 px-2 font-semibold">
        <Link href="/contact?interes=ruta-datos-ia">{t("button")}</Link>
      </Button>
    </StickyBar>
  );
}
