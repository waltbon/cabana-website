import Image from "next/image";
import { Database, Hammer, MessageSquare, Users } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { SectionHeading } from "@/components/section-heading";
import { trazoTags } from "@/components/ui/trazo";

/** Same order as `decision.items`. */
const icons = [Users, Database, MessageSquare];

export async function DecisionSection() {
  const t = await getTranslations("casoLondon.decision");
  const items = t.raw("items") as string[];

  return (
    <section className="bg-cabana-light py-16 md:py-24">
      <div className="container grid items-center gap-10 lg:grid-cols-[1fr_28rem] lg:gap-14 xl:grid-cols-[1fr_35rem] xl:gap-20">
        <div className="flex flex-col gap-8">
          <SectionHeading eyebrow={t("eyebrow")}>
            <h2 className="text-foreground">{t.rich("title", trazoTags)}</h2>
            <p className="text-lg text-foreground">{t("body")}</p>
          </SectionHeading>
          <Image
            src="/casos-de-exito/equipo.webp"
            alt=""
            width={1434}
            height={1939}
            sizes="240px"
            className="mx-auto h-auto w-52 lg:mx-8 lg:w-60"
          />
        </div>
        <div className="overflow-hidden rounded-xl bg-card">
          <div className="flex flex-col gap-7 p-6 md:p-9">
            <p className="text-lg text-foreground">{t("lead")}</p>
            <ul>
              {items.map((item, i) => {
                const Icon = icons[i];
                return (
                  <li key={item} className="group flex gap-4 md:gap-5">
                    <span className="flex flex-col items-center" aria-hidden>
                      <span className="flex size-12 shrink-0 items-center justify-center rounded-full bg-cabana-green text-cabana-dark md:size-14">
                        <Icon className="size-5.5 md:size-6" />
                      </span>
                      <span className="h-5 w-0.5 bg-foreground group-last:hidden" />
                    </span>
                    <span className="flex h-12 items-center text-lg leading-6 font-medium text-foreground md:h-14 md:text-xl">
                      {item}
                    </span>
                  </li>
                );
              })}
            </ul>
          </div>
          <p className="flex items-center gap-5 bg-section-dark p-6 text-lg font-medium text-white md:px-9 md:py-7">
            <Hammer className="size-7 shrink-0 text-cabana-green" aria-hidden />
            {t("outro")}
          </p>
        </div>
      </div>
    </section>
  );
}
