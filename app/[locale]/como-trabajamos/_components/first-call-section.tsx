import { trazoTags } from "@/components/ui/trazo";
import { getTranslations } from "next-intl/server";

type Item = { title: string; body: string };

/** What the visitor takes away from the first 20-minute call. */
export async function FirstCallSection() {
  const t = await getTranslations("comoTrabajamos.firstCall");
  const items = t.raw("items") as Item[];

  return (
    <section className="bg-section-light py-16 md:py-24">
      <div className="container flex flex-col gap-8 md:gap-10">
        <div className="flex flex-col gap-3">
          <h2 className="text-foreground">{t.rich("title", trazoTags)}</h2>
          <p className="text-lg text-muted-foreground">{t("intro")}</p>
        </div>
        <ol className="grid gap-4 lg:grid-cols-3">
          {items.map((item, i) => (
            <li key={item.title} className="flex flex-col gap-3.5 rounded-xl border bg-card p-7">
              <span aria-hidden className="text-sm font-semibold tracking-wide text-primary">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="text-xl font-semibold text-foreground">{item.title}</h3>
              <p className="text-muted-foreground">{item.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
