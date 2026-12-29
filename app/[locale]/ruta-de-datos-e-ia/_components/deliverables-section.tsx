import { trazoTags } from "@/components/ui/trazo";
import Image from "next/image";
import { getTranslations } from "next-intl/server";
import { SectionHeading } from "./section-heading";

type Deliverable = { title: string; body: string };

function DeliverableCard({
  item,
  number,
  featured,
}: {
  item: Deliverable;
  number: number;
  featured?: boolean;
}) {
  const copy = (
    <>
      <span className="text-3xl font-bold text-primary">{String(number).padStart(2, "0")}</span>
      <h3 className="text-foreground">{item.title}</h3>
      <p className="text-muted-foreground">{item.body}</p>
    </>
  );

  if (!featured) {
    return <div className="flex flex-col gap-4 rounded-xl border bg-card p-6">{copy}</div>;
  }

  return (
    <div className="grid items-center gap-6 rounded-xl border bg-cabana-light p-6 md:grid-cols-2 md:gap-10 md:p-8">
      <Image
        src="/ruta-ai/deliverable-map.webp"
        alt=""
        width={1961}
        height={1339}
        sizes="(min-width: 768px) 384px, 100vw"
        className="mx-auto h-auto w-full max-w-sm md:order-last"
      />
      <div className="flex flex-col gap-4">{copy}</div>
    </div>
  );
}

export async function DeliverablesSection() {
  const t = await getTranslations("rutaDatosIa.deliverables");
  const [featured, ...rest] = t.raw("items") as Deliverable[];

  return (
    <section id="incluye" className="bg-background py-16 md:py-24 scroll-mt-14">
      <div className="container flex flex-col gap-12">
        <SectionHeading eyebrow={t("eyebrow")}>
          <h2 className="text-foreground">{t.rich("title", trazoTags)}</h2>
        </SectionHeading>
        <div className="flex flex-col gap-6">
          <DeliverableCard item={featured} number={1} featured />
          <div className="grid gap-6 md:grid-cols-3">
            {rest.map((item, i) => (
              <DeliverableCard key={item.title} item={item} number={i + 2} />
            ))}
          </div>
        </div>
        <div className="flex max-w-3xl flex-col gap-4 text-lg">
          <p className="text-muted-foreground">{t("also")}</p>
          <p className="font-medium text-foreground">{t("note")}</p>
        </div>
      </div>
    </section>
  );
}
