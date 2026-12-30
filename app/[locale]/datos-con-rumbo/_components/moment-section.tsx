import { Flag, Layers, RefreshCw } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { SectionHeading } from "@/components/section-heading";
import { trazoTags } from "@/components/ui/trazo";

type MomentItem = { title: string; body: string };

/** Same order as `moment.items`: modernize, restructure, start. */
const icons = [RefreshCw, Layers, Flag];

export async function MomentSection() {
  const t = await getTranslations("datosConRumbo.moment");
  const items = t.raw("items") as MomentItem[];

  return (
    <section className="bg-background py-16 md:py-24">
      <div className="container flex flex-col gap-8 md:gap-12">
        <SectionHeading eyebrow={t("eyebrow")}>
          <h2 className="text-foreground">{t.rich("title", trazoTags)}</h2>
          <p className="text-lg text-muted-foreground">{t("intro")}</p>
        </SectionHeading>
        <ul className="grid gap-4 md:grid-cols-3 md:gap-6">
          {items.map((item, i) => {
            const Icon = icons[i];
            return (
              <li
                key={item.title}
                className="flex flex-col gap-5 rounded-xl border bg-section-light p-6 md:p-8"
              >
                <Icon className="size-8 text-primary" aria-hidden />
                <div className="flex flex-col gap-2">
                  <h3 className="text-foreground">{item.title}</h3>
                  <p className="text-muted-foreground md:text-lg">{item.body}</p>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
