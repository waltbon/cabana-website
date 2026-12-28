"use client";

import { useEffect, useState } from "react";
import { ArrowRight, ChevronDown } from "lucide-react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils";
import type { TocItem } from "@/lib/post-toc";

/** Distance from the top of the viewport at which a section counts as the one being read. */
const READING_LINE = 140;

function useActiveSection(items: TocItem[]) {
  const [active, setActive] = useState(items[0]?.id);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const passed = items.filter(({ id }) => {
        const heading = document.getElementById(id);
        return heading && heading.getBoundingClientRect().top <= READING_LINE;
      });
      setActive((passed.at(-1) ?? items[0])?.id);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
    };
  }, [items]);

  return active;
}

/** Article index: collapsed above the text on mobile, fixed beside it on desktop. */
export function PostToc({ items, contactHref }: { items: TocItem[]; contactHref: string }) {
  const t = useTranslations("blog.toc");
  const active = useActiveSection(items);

  return (
    <aside className="lg:sticky lg:top-28 lg:order-last lg:max-h-[calc(100vh-8rem)] lg:overflow-y-auto">
      <details className="group rounded-md border border-border lg:hidden">
        <summary className="flex h-12 cursor-pointer list-none items-center justify-between px-4 text-sm font-semibold text-foreground [&::-webkit-details-marker]:hidden">
          {t("title")}
          <ChevronDown
            className="size-4 text-muted-foreground transition-transform group-open:rotate-180 motion-reduce:transition-none"
            aria-hidden="true"
          />
        </summary>
        <nav aria-label={t("title")}>
          <ol className="flex flex-col px-4 pb-2">
            {items.map(({ id, text }) => (
              <li key={id}>
                <a href={`#${id}`} className="flex min-h-11 items-center text-sm text-muted-foreground hover:text-primary">
                  {text}
                </a>
              </li>
            ))}
          </ol>
        </nav>
      </details>

      <div className="hidden flex-col gap-5 lg:flex">
        <nav aria-label={t("title")} className="flex flex-col gap-3">
          <p className="text-sm font-semibold text-foreground">{t("title")}</p>
          <ol className="flex flex-col border-l border-border">
            {items.map(({ id, text }) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  aria-current={active === id ? "location" : undefined}
                  className={cn(
                    "-ml-px block border-l-2 px-4 py-2 text-sm leading-snug",
                    active === id
                      ? "border-primary font-semibold text-primary"
                      : "border-transparent text-muted-foreground hover:text-foreground",
                  )}
                >
                  {text}
                </a>
              </li>
            ))}
          </ol>
        </nav>
        <Link
          href={contactHref}
          className="inline-flex items-center gap-1.5 self-start text-sm font-semibold text-primary underline-offset-4 hover:underline"
        >
          {t("contact")}
          <ArrowRight className="size-4" aria-hidden="true" />
        </Link>
      </div>
    </aside>
  );
}
