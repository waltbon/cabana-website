import { Link } from "@/i18n/navigation";
import { Button } from "@/components/ui/button";
import { Download } from "lucide-react";
import { getLocale, getTranslations } from "next-intl/server";
import { getGuide, type GuideId } from "@/lib/service-guides";
import { GuideDownloadLink } from "./guide-download-link";
import { StickyBar } from "./sticky-bar";

/**
 * Main action of a service page always at hand on phones, next to its guide
 * when there is one. The page needs a `portada` and a `contact` element.
 */
export async function StickyCTA({ guide, label }: { guide: GuideId; label: string }) {
  const data = getGuide(guide, await getLocale());
  const tGuide = data && (await getTranslations(data.messages));

  return (
    <StickyBar afterId="portada" untilId="contact">
      {data && tGuide && (
        <Button
          asChild
          variant="outline"
          className="h-12 flex-1 gap-2 border-foreground px-2 font-semibold"
        >
          <GuideDownloadLink guide={guide} href={data.href} section="barra">
            <Download className="size-4 shrink-0 max-[359px]:hidden" aria-hidden />
            {tGuide("button")}
          </GuideDownloadLink>
        </Button>
      )}
      <Button asChild className="h-12 flex-1 px-2 font-semibold">
        <Link href={`/contact?interes=${guide}`}>{label}</Link>
      </Button>
    </StickyBar>
  );
}
