import type { ReactNode } from "react";
import { trazoTags } from "@/components/ui/trazo";
import { Factory, FileCheck, Sparkles } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { SectionHeading } from "@/components/section-heading";

/** Same order as `notFor.items`; the copy marks the linked words as <link>. */
const items = [
  { key: "items.0", href: "/ai-first-move", Icon: Sparkles },
  { key: "items.1", href: "/lo-que-hacemos/modernizacion-de-datos", Icon: FileCheck },
  { key: "items.2", href: null, Icon: Factory },
];

export async function NotForSection() {
  const t = await getTranslations("rutaDatosIa.notFor");

  return (
    <section className="bg-cabana-light py-16 md:py-24">
      <div className="container flex flex-col gap-8 md:gap-12">
        <SectionHeading eyebrow={t("eyebrow")}>
          <h2 className="text-foreground">{t.rich("title", trazoTags)}</h2>
        </SectionHeading>
        <ul className="divide-y overflow-hidden rounded-xl bg-card">
          {items.map(({ key, href, Icon }) => (
            <li
              key={key}
              className="flex items-start gap-4 p-6 text-lg font-medium text-foreground md:gap-6 md:px-8 md:py-7"
            >
              <Icon className="mt-0.5 size-6 shrink-0" aria-hidden />
              <p>
                {t.rich(key, {
                  link: (chunks: ReactNode) =>
                    href ? (
                      <Link
                        href={href}
                        className="rounded-sm font-semibold text-primary underline underline-offset-4 focus-visible:ring-2 focus-visible:ring-ring"
                      >
                        {chunks}
                      </Link>
                    ) : (
                      chunks
                    ),
                })}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
