import { getTranslations } from "next-intl/server";
import { trazoTags } from "@/components/ui/trazo";

export type FaqItem = { question: string; answer: string };

/** The answers are short, so they are always visible instead of an accordion. */
export async function FaqSection() {
  const t = await getTranslations("datosConRumbo.faq");
  const items = t.raw("items") as FaqItem[];

  return (
    <section className="bg-background py-16 md:pt-24 md:pb-12">
      <div className="container flex flex-col gap-8 md:gap-12">
        <h2 className="text-foreground">{t.rich("title", trazoTags)}</h2>
        <ul className="grid md:grid-cols-2 md:gap-x-16 md:gap-y-10">
          {items.map((item) => (
            <li
              key={item.question}
              className="flex flex-col gap-2 border-t border-foreground py-5 md:border-t-2 md:pt-6 md:pb-0"
            >
              <h3 className="text-lg leading-6 text-foreground md:text-xl md:leading-7">
                {item.question}
              </h3>
              <p className="text-muted-foreground md:text-lg">{item.answer}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
