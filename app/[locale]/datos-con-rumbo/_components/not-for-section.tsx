import { ArrowRight, Factory, FileCheck, GraduationCap, Map as MapIcon } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { SectionHeading } from "@/components/section-heading";
import { trazoTags } from "@/components/ui/trazo";
import { Link } from "@/i18n/navigation";

/** Same order as `notFor.items`; the first two lead to that starting point. */
const targets = [
  { Icon: MapIcon, href: "/ruta-de-datos-e-ia" },
  { Icon: FileCheck, href: "/contact?interes=area" },
  { Icon: GraduationCap },
  { Icon: Factory },
];

const row =
  "flex items-start gap-4 p-5 font-medium text-foreground md:gap-6 md:px-8 md:py-7 md:text-lg";

export async function NotForSection() {
  const t = await getTranslations("datosConRumbo.notFor");
  const items = t.raw("items") as string[];

  return (
    <section className="bg-cabana-light py-16 md:py-24">
      <div className="container flex flex-col gap-8 md:gap-12">
        <SectionHeading eyebrow={t("eyebrow")}>
          <h2 className="text-foreground">{t.rich("title", trazoTags)}</h2>
        </SectionHeading>
        <ul className="divide-y overflow-hidden rounded-xl bg-card">
          {items.map((item, i) => {
            const { Icon, href } = targets[i];
            const content = (
              <>
                <Icon className="mt-0.5 size-6 shrink-0" aria-hidden />
                <span className="flex-1">{item}</span>
              </>
            );
            return (
              <li key={item}>
                {href ? (
                  <Link
                    href={href}
                    className={`${row} group transition-colors hover:bg-section-light focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none focus-visible:ring-inset`}
                  >
                    {content}
                    <ArrowRight
                      className="mt-1 size-5 shrink-0 text-primary transition-transform motion-safe:group-hover:translate-x-1"
                      aria-hidden
                    />
                  </Link>
                ) : (
                  <p className={row}>{content}</p>
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
