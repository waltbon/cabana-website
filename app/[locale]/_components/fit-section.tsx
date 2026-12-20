import { trazoTags } from "@/components/ui/trazo";
import { getTranslations } from "next-intl/server";

/** Who Cabana works with (design: CH-inicio-v3). */
export async function FitSection() {
  const t = await getTranslations("inicio.fit");

  return (
    <section className="bg-section-light py-16 md:py-24">
      <div className="container grid gap-5 lg:grid-cols-2 lg:gap-20">
        <h2 className="text-foreground">{t.rich("title", trazoTags)}</h2>
        <p className="text-lg text-muted-foreground md:text-xl">{t("body")}</p>
      </div>
    </section>
  );
}
