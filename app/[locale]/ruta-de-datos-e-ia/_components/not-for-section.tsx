import type { ReactNode } from "react";
import { trazoTags } from "@/components/ui/trazo";
import { ArrowRightLeft } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { SectionHeading } from "./section-heading";

/** Same order as `notFor.items`; the copy marks the linked words as <link>. */
const items = [
  { key: "items.0", href: "/ai-first-move" },
  { key: "items.1", href: "/lo-que-hacemos/modernizacion-de-datos" },
  { key: "items.2", href: null },
];

export async function NotForSection() {
  const t = await getTranslations("rutaDatosIa.notFor");

  return (
    <section className="bg-section-light py-16 md:py-24">
      <div className="container flex flex-col gap-12">
        <SectionHeading eyebrow={t("eyebrow")}>
          <h2 className="text-foreground">{t.rich("title", trazoTags)}</h2>
        </SectionHeading>
        <ul className="grid gap-4 md:grid-cols-3">
          {items.map(({ key, href }) => (
            <li
              key={key}
              className="flex items-start gap-4 rounded-xl bg-card p-6 text-foreground"
            >
              <ArrowRightLeft
                className="mt-0.5 size-5 shrink-0 text-muted-foreground"
                aria-hidden
              />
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
