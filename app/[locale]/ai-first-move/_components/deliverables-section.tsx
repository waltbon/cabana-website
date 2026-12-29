import Image from "next/image";
import { getTranslations } from "next-intl/server";
import { trazoTags } from "@/components/ui/trazo";
import { SectionHeading } from "@/components/section-heading";

type Deliverable = { title: string; body: string };

export async function DeliverablesSection() {
  const t = await getTranslations("aiFirstMove.deliverables");
  const items = t.raw("items") as Deliverable[];

  return (
    <section className="bg-background py-16 md:py-24">
      <div className="container grid gap-8 lg:grid-cols-[32rem_1fr] lg:gap-20">
        <div className="flex flex-col gap-6 lg:gap-10">
          <SectionHeading eyebrow={t("eyebrow")}>
            <h2 className="text-foreground">{t.rich("title", trazoTags)}</h2>
          </SectionHeading>
          <Image
            src="/ai-first-move/deliverable-machine.webp"
            alt=""
            width={2121}
            height={1282}
            sizes="(min-width: 1024px) 480px, (min-width: 496px) 448px, 100vw"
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
    </section>
  );
}
