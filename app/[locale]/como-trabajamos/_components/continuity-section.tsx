import { trazoTags } from "@/components/ui/trazo";
import { getTranslations } from "next-intl/server";
import { Badge } from "@/components/ui/badge";

/** After delivery: the client can continue alone; staying is shown with facts. */
export async function ContinuitySection() {
  const t = await getTranslations("comoTrabajamos.continuity");
  const proof = t.raw("proof") as string[];

  return (
    <section className="bg-background py-16 md:py-24">
      <div className="container grid gap-8 lg:grid-cols-[1fr_26rem] lg:items-center lg:gap-20">
        <div className="flex flex-col gap-4">
          <Badge variant="pretitle" className="self-start">
            {t("eyebrow")}
          </Badge>
          <h2 className="text-foreground">{t.rich("title", trazoTags)}</h2>
          <p className="text-lg text-muted-foreground">{t("body")}</p>
        </div>
        <ul className="flex flex-col gap-4">
          {proof.map((item) => (
            <li key={item} className="flex flex-col gap-4 rounded-xl bg-cabana-light p-7">
              <span aria-hidden className="h-0.75 w-12 bg-primary" />
              <span className="text-xl font-semibold text-foreground">{item}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
