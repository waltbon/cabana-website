import { Download } from "lucide-react";
import { getLocale, getTranslations } from "next-intl/server";
import { Button } from "@/components/ui/button";
import { getGuide, type GuideId } from "@/lib/service-guides";
import { GuideDownloadLink } from "./guide-download-link";

/** Secondary action of a dark hero. Renders nothing when the locale has no guide. */
export async function GuideHeroButton({ guide }: { guide: GuideId }) {
  const data = getGuide(guide, await getLocale());
  if (!data) return null;

  const t = await getTranslations(data.messages);

  return (
    <Button
      asChild
      size="lg"
      variant="outline"
      className="gap-2 border-white bg-transparent px-6 font-semibold text-white hover:bg-white hover:text-foreground"
    >
      <GuideDownloadLink guide={guide} href={data.href} section="portada">
        <Download className="size-4" aria-hidden />
        {t("button")}
      </GuideDownloadLink>
    </Button>
  );
}
