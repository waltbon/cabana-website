import { trazoTags } from "@/components/ui/trazo";
import Image from "next/image";
import { getRutaDatosIaTranslations } from "../lib/i18n";

export async function PromiseSection() {
  const t = await getRutaDatosIaTranslations("promise");
  const items = t.raw("items") as string[];

  return (
    <section className="bg-section-light py-16 md:py-24">
      <div className="container grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
        <div className="flex flex-col gap-6">
          <h2 className="text-foreground">{t.rich("title", trazoTags)}</h2>
          <ol className="divide-y">
            {items.map((item, i) => (
              <li key={item} className="flex items-baseline gap-5 py-5">
                <span className="w-10 shrink-0 text-3xl font-bold text-primary">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="text-foreground">{item}</h3>
              </li>
            ))}
          </ol>
        </div>
        <Image
          src="/ruta-ai/roadmap.webp"
          alt={t("illustrationAlt")}
          width={2000}
          height={1116}
          sizes="(min-width: 1024px) 560px, 100vw"
          className="mx-auto h-auto w-full max-w-xl lg:max-w-none"
        />
      </div>
    </section>
  );
}
