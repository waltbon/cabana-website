import { CalendarCheck, Database, UserCheck, Users } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { trazoTags } from "@/components/ui/trazo";

/** Same order as `clientTime.items`. */
const icons = [UserCheck, Database, Users];

export async function ClientTimeSection() {
  const t = await getTranslations("datosConRumbo.clientTime");
  const items = t.raw("items") as string[];

  return (
    <section className="bg-section-slate py-16 md:py-24">
      <div className="container flex flex-col gap-8 md:gap-12">
        <h2 className="text-foreground">{t.rich("title", trazoTags)}</h2>
        <ul className="grid md:grid-cols-3 md:gap-8">
          {items.map((item, i) => {
            const Icon = icons[i];
            return (
              <li
                key={item}
                className="flex gap-4 border-t border-foreground py-5 text-[17px] font-medium text-foreground md:flex-col md:border-t-2 md:pt-6 md:pb-0 md:text-xl"
              >
                <Icon className="size-7 shrink-0 text-primary" aria-hidden />
                {item}
              </li>
            );
          })}
        </ul>
        <p className="flex max-w-4xl gap-4 text-foreground md:text-lg">
          <CalendarCheck className="mt-0.5 size-6 shrink-0 text-primary" aria-hidden />
          {t("prep")}
        </p>
      </div>
    </section>
  );
}
