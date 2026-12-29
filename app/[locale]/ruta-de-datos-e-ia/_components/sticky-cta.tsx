import { Link } from "@/i18n/navigation";
import { Button } from "@/components/ui/button";
import { Download } from "lucide-react";
import { getLocale, getTranslations } from "next-intl/server";
import { getGuideHref } from "./guide";
import { GuideDownloadLink } from "./guide-download-link";
import { StickyBar } from "./sticky-bar";

/** Main action always at hand on phones; the guide stays secondary, as an icon. */
export async function StickyCTA() {
  const t = await getTranslations("rutaDatosIa.cta");
  const guideHref = getGuideHref(await getLocale());

  return (
    <StickyBar afterId="portada" untilId="contact">
      <Button asChild size="lg" className="flex-1">
        <Link href="/contact?interes=ruta-datos-ia">{t("button")}</Link>
      </Button>
      {guideHref && (
        <Button asChild variant="outline" className="size-11 shrink-0 p-0">
          <GuideDownloadLink href={guideHref} section="barra" aria-label={t("guideLink")}>
            <Download className="size-5" aria-hidden />
          </GuideDownloadLink>
        </Button>
      )}
    </StickyBar>
  );
}
