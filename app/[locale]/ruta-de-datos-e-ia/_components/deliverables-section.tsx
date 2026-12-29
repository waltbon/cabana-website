import Image from "next/image";
import { CalendarPlus, FolderCheck } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { trazoTags } from "@/components/ui/trazo";
import { SectionHeading } from "@/components/section-heading";

type Deliverable = { title: string; body: string };

const notes = [
  { key: "also", Icon: CalendarPlus },
  { key: "note", Icon: FolderCheck },
];

export async function DeliverablesSection() {
  const t = await getTranslations("rutaDatosIa.deliverables");
  const items = t.raw("items") as Deliverable[];

  return (
    <section id="incluye" className="scroll-mt-14 bg-background py-16 md:py-24">
      <div className="container flex flex-col gap-8 md:gap-12">
        <div className="grid gap-8 lg:grid-cols-[27rem_1fr] lg:gap-20">
          <div className="flex flex-col gap-6 lg:gap-10">
            <SectionHeading eyebrow={t("eyebrow")}>
              <h2 className="text-foreground">{t.rich("title", trazoTags)}</h2>
            </SectionHeading>
            <Image
              src="/ruta-ai/deliverable-map.webp"
              alt=""
              width={1961}
              height={1339}
              sizes="(min-width: 1024px) 432px, (min-width: 496px) 448px, 100vw"
              className="mx-auto h-auto w-full max-w-md lg:max-w-none"
            />
          </div>
          <ol className="divide-y border-t-2 border-foreground">
            {items.map((item, i) => (
              <li key={item.title} className="flex gap-4 py-6 md:gap-7 md:py-7">
                <span
                  className="w-7 shrink-0 text-4xl leading-none font-bold text-primary md:w-11 md:text-5xl md:leading-none"
                  aria-hidden
                >
                  {i + 1}
                </span>
                <div className="flex flex-col gap-2">
                  <h3 className="text-xl leading-7 text-foreground md:text-2xl">{item.title}</h3>
                  <p className="text-muted-foreground md:text-lg">{item.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
        <div className="grid gap-5 rounded-xl border bg-section-light p-6 md:grid-cols-2 md:gap-12 md:px-10 md:py-8">
          {notes.map(({ key, Icon }) => (
            <p key={key} className="flex gap-4 font-medium text-foreground md:text-lg">
              <Icon className="mt-0.5 size-6 shrink-0 text-primary" aria-hidden />
              {t(key)}
            </p>
          ))}
        </div>
      </div>
    </section>
  );
}
