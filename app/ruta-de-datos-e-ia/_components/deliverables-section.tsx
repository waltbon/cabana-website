import { trazoTags } from "@/components/ui/trazo";
import {
  FileText,
  Info,
  Layers,
  Map,
  PhoneCall,
  Presentation,
  Route,
  Users,
  type LucideIcon,
} from "lucide-react";
import Image from "next/image";
import { getRutaDatosIaTranslations } from "../lib/i18n";

type Deliverable = { title: string; body: string };

const icons: LucideIcon[] = [Map, Users, FileText, Route, Layers, Presentation, PhoneCall];

function DeliverableCard({
  item,
  icon: Icon,
  featured,
}: {
  item: Deliverable;
  icon: LucideIcon;
  featured?: boolean;
}) {
  const copy = (
    <>
      <span className="icon-wrapper icon-wrapper-md">
        <Icon className="size-6 text-white" aria-hidden />
      </span>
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
  const t = await getRutaDatosIaTranslations("deliverables");
  const [featured, ...rest] = t.raw("items") as Deliverable[];

  return (
    <section id="incluye" className="bg-background py-16 md:py-24 scroll-mt-14">
      <div className="container flex flex-col gap-12">
        <h2 className="text-foreground">{t.rich("title", trazoTags)}</h2>
        <div className="flex flex-col gap-6">
          <DeliverableCard item={featured} icon={icons[0]} featured />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {rest.map((item, i) => (
              <DeliverableCard key={item.title} item={item} icon={icons[i + 1]} />
            ))}
          </div>
        </div>
        <p className="flex items-start gap-2.5 text-sm text-muted-foreground">
          <Info className="mt-0.5 size-4 shrink-0" aria-hidden />
          {t("note")}
        </p>
      </div>
    </section>
  );
}
