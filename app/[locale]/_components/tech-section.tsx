import { getTranslations } from "next-intl/server";

/** Technologies the team works with, as plain names (design: CH-inicio-v3). */
export async function TechSection() {
  const t = await getTranslations("inicio.tech");
  const items = t.raw("items") as string[];

  return (
    <section className="bg-background py-16 md:py-20">
      <div className="container flex flex-col items-center gap-6 text-center md:gap-8">
        <h2 className="text-2xl text-foreground md:text-3xl">{t("title")}</h2>
        <ul className="flex flex-wrap justify-center gap-3 md:gap-4">
          {items.map((item) => (
            <li
              key={item}
              className="rounded-full border bg-background px-4.5 py-2.5 font-semibold text-foreground md:px-6 md:py-3 md:text-lg"
            >
              {item}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
