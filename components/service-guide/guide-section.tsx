import Image from "next/image";
import { Download } from "lucide-react";
import { getLocale, getTranslations } from "next-intl/server";
import { trazoTags } from "@/components/ui/trazo";
import { Button } from "@/components/ui/button";
import { getGuide, type GuideId } from "@/lib/service-guides";
import { GuideDownloadLink } from "./guide-download-link";

const pageClass = "h-auto rounded-md border-2 border-foreground";

/** `overlap` pulls the cover up over the example page. */
const layouts = {
  landscape: {
    height: 927,
    sizes: "(min-width: 1024px) 384px, 80vw",
    width: "w-4/5",
    overlap: "-mt-[41%]",
  },
  portrait: {
    height: 1699,
    sizes: "(min-width: 640px) 300px, 62vw",
    width: "w-5/8",
    overlap: "-mt-[80%]",
  },
};

/** Free download of a service guide. Renders nothing when the locale has no guide. */
export async function GuideSection({ guide }: { guide: GuideId }) {
  const data = getGuide(guide, await getLocale());
  if (!data) return null;

  const t = await getTranslations(data.messages);
  const layout = layouts[data.portrait ? "portrait" : "landscape"];
  const page = {
    alt: "",
    width: 1200,
    height: layout.height,
    sizes: layout.sizes,
  };

  return (
    <section className="bg-cabana-light py-14 md:py-20">
      <div className="container grid items-center gap-10 lg:grid-cols-[30rem_1fr] lg:gap-18">
        {/* The cover overlaps a page of the example */}
        <div className="mx-auto w-full max-w-120">
          <Image
            {...page}
            alt=""
            src={data.example}
            className={`${pageClass} ${layout.width} ml-auto`}
          />
          <Image
            {...page}
            alt=""
            src={data.cover}
            className={`${pageClass} ${layout.width} relative ${layout.overlap}`}
          />
        </div>
        <div className="flex flex-col gap-5">
          <h2 className="max-w-md text-foreground">{t.rich("title", trazoTags)}</h2>
          <p className="text-[17px] text-foreground md:text-lg">{t("body")}</p>
          <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:items-center sm:gap-5">
            <Button asChild size="lg" className="h-12 gap-2 text-base">
              <GuideDownloadLink guide={guide} href={data.href} section="guia">
                <Download className="size-4.5" aria-hidden />
                {t("button")}
              </GuideDownloadLink>
            </Button>
            <p className="text-sm text-foreground md:text-base">{t("note")}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
