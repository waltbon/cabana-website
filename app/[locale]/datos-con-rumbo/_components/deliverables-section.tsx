import Image from "next/image";
import { FolderCheck } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { SectionHeading } from "@/components/section-heading";
import { trazoTags } from "@/components/ui/trazo";

type Deliverable = { title: string; body: string };

export async function DeliverablesSection() {
  const [t, tBoard] = await Promise.all([
    getTranslations("datosConRumbo.deliverables"),
    getTranslations("datosConRumbo.board"),
  ]);
  const items = t.raw("items") as Deliverable[];

  return (
    <section className="bg-background py-16 md:py-24">
      <div className="container flex flex-col gap-8 md:gap-12">
        <div className="grid gap-8 lg:grid-cols-[32.5rem_1fr] lg:gap-20">
          <div className="flex flex-col gap-8">
            <SectionHeading eyebrow={t("eyebrow")}>
              <h2 className="text-foreground">{t.rich("title", trazoTags)}</h2>
            </SectionHeading>
            <figure className="flex flex-col gap-4">
              <div className="grid grid-cols-2 gap-3 md:gap-4">
                {[1, 2].map((page) => (
                  <Image
                    key={page}
                    src={`/datos-con-rumbo/entrega-pagina-${page}.webp`}
                    alt=""
                    width={1224}
                    height={1584}
                    sizes="(min-width: 1024px) 252px, 50vw"
                    className="h-auto w-full border shadow-md"
                  />
                ))}
              </div>
              <figcaption className="text-sm text-muted-foreground">{tBoard("label")}</figcaption>
            </figure>
          </div>
          <ol className="divide-y self-start border-t-2 border-foreground">
            {items.map((item, i) => (
              <li key={item.title} className="flex gap-4 py-6 md:gap-7 md:py-8">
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
        <p className="flex gap-4 rounded-xl border bg-section-light p-6 font-medium text-foreground md:px-10 md:py-7 md:text-lg">
          <FolderCheck className="mt-0.5 size-6 shrink-0 text-primary" aria-hidden />
          {t("note")}
        </p>
      </div>
    </section>
  );
}
