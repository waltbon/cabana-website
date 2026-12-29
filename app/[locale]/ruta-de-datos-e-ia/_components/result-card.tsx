import { getImageProps } from "next/image";
import { CornerDownRight } from "lucide-react";
import { getLocale, getTranslations } from "next-intl/server";

/**
 * Result card of the example. The text is part of the artwork, which only
 * exists in Spanish, so /en does not show it.
 *
 * <picture> makes the browser download a single version. Below `lg` the text of
 * the desktop one would drop under 16px, so tablets get the phone version too.
 */
export async function ResultCard() {
  if ((await getLocale()) !== "es") return null;

  const t = await getTranslations("rutaDatosIa.example");
  const alt = t("cardAlt");
  const { props: desktop } = getImageProps({
    src: "/ruta-ai/tarjeta-resultado-escritorio.webp",
    alt,
    width: 2208,
    height: 1324,
    sizes: "(min-width: 1200px) 1104px, calc(100vw - 96px)",
  });
  const { props: phone } = getImageProps({
    src: "/ruta-ai/tarjeta-resultado-telefono.webp",
    alt,
    width: 1026,
    height: 2304,
    sizes: "(min-width: 496px) 448px, calc(100vw - 48px)",
  });

  return (
    <div className="flex flex-col gap-6">
      <p className="flex items-center gap-3 text-xl font-semibold text-foreground md:text-2xl">
        <CornerDownRight className="size-6 shrink-0 text-primary" aria-hidden />
        {t("cardIntro")}
      </p>
      <picture>
        <source
          media="(min-width: 1024px)"
          srcSet={desktop.srcSet}
          sizes={desktop.sizes}
          width={desktop.width}
          height={desktop.height}
        />
        {/* eslint-disable-next-line jsx-a11y/alt-text -- alt comes from getImageProps */}
        <img {...phone} className="mx-auto h-auto w-full max-w-md lg:max-w-none" />
      </picture>
    </div>
  );
}
