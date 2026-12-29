import Image from "next/image";
import { BookOpen, ChartLine, CircleCheck, KeyRound, Paperclip } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { SectionHeading } from "@/components/section-heading";
import { trazoTags } from "@/components/ui/trazo";
import { PlatformPreview } from "./platform-preview";

/** Same order as `built.assistant.items`. */
const assistantIcons = [ChartLine, BookOpen, Paperclip];

const numberClass = "text-4xl leading-none font-bold md:text-5xl md:leading-none";

export async function BuiltSection() {
  const t = await getTranslations("casoLondon.built");
  const dataBody = t.raw("data.body") as string[];
  const platformItems = t.raw("platform.items") as string[];
  const assistantItems = t.raw("assistant.items") as string[];

  return (
    <section className="bg-background py-16 md:py-24">
      <div className="container flex flex-col gap-12 md:gap-20">
        <SectionHeading eyebrow={t("eyebrow")}>
          <h2 className="text-foreground">{t.rich("title", trazoTags)}</h2>
        </SectionHeading>

        <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-20">
          <Image
            src="/home/areas/modernizacion-de-datos.webp"
            alt=""
            width={1201}
            height={699}
            sizes="(min-width: 1024px) 560px, 100vw"
            className="h-auto w-full"
          />
          <div className="flex flex-col gap-4">
            <span className={`${numberClass} text-primary`} aria-hidden>
              1
            </span>
            <h3 className="text-foreground md:text-3xl">{t("data.title")}</h3>
            {dataBody.map((paragraph) => (
              <p key={paragraph} className="text-muted-foreground md:text-lg">
                {paragraph}
              </p>
            ))}
          </div>
        </div>

        <div className="grid overflow-hidden rounded-xl bg-section-dark lg:grid-cols-[1fr_54%] xl:grid-cols-[1fr_58%]">
          <div className="flex flex-col gap-4 p-6 md:p-10 xl:p-14">
            <span className={`${numberClass} text-cabana-green`} aria-hidden>
              2
            </span>
            <h3 className="text-white md:text-3xl md:leading-tight">{t("platform.title")}</h3>
            <p className="text-slate-300 md:text-lg">{t("platform.body")}</p>
            <ul className="flex flex-col gap-3 text-white md:text-lg">
              {platformItems.map((item) => (
                <li key={item} className="flex gap-3">
                  <CircleCheck className="mt-0.5 size-5.5 shrink-0 text-cabana-green" aria-hidden />
                  {item}
                </li>
              ))}
            </ul>
            <p className="text-slate-300">{t("platform.note")}</p>
          </div>
          <div className="pl-6 md:pl-10 lg:pt-10 lg:pl-0 xl:pt-14">
            <PlatformPreview />
          </div>
        </div>

        <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-20">
          <Image
            src="/home/areas/conocimiento-empresarial.webp"
            alt=""
            width={1189}
            height={643}
            sizes="(min-width: 1024px) 560px, 100vw"
            className="h-auto w-full lg:order-last"
          />
          <div className="flex flex-col gap-4">
            <span className={`${numberClass} text-primary`} aria-hidden>
              3
            </span>
            <h3 className="text-foreground md:text-3xl">{t("assistant.title")}</h3>
            <p className="text-muted-foreground md:text-lg">{t("assistant.body")}</p>
            <ul className="flex flex-col gap-3">
              {assistantItems.map((item, i) => {
                const Icon = assistantIcons[i];
                return (
                  <li
                    key={item}
                    className="flex items-center gap-4 rounded-xl rounded-bl-none border bg-section-light px-5 py-3.5 font-medium text-foreground"
                  >
                    <Icon className="size-5.5 shrink-0 text-primary" aria-hidden />
                    {item}
                  </li>
                );
              })}
            </ul>
            <p className="flex gap-3 text-muted-foreground">
              <KeyRound className="mt-0.5 size-5 shrink-0 text-primary" aria-hidden />
              {t("assistant.note")}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
