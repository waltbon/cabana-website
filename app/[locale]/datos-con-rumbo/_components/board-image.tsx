import Image from "next/image";
import { getTranslations } from "next-intl/server";

/** Close-up of one zone of the workshop board, always with the example label. */
export async function BoardImage({
  src,
  width,
  height,
  imageClassName,
}: {
  src: string;
  width: number;
  height: number;
  imageClassName?: string;
}) {
  const t = await getTranslations("datosConRumbo.board");

  return (
    <figure className="flex flex-col gap-3">
      <div className="rounded-xl bg-card lg:p-7">
        <Image
          src={src}
          alt=""
          width={width}
          height={height}
          sizes="(min-width: 1024px) 650px, 100vw"
          className={`mx-auto h-auto w-full rounded-xl lg:rounded-none ${imageClassName ?? ""}`}
        />
      </div>
      <figcaption className="text-sm text-foreground">{t("label")}</figcaption>
    </figure>
  );
}
