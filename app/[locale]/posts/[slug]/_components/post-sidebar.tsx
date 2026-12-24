"use client";

import { m } from "framer-motion";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { Button } from "@/components/ui/button";

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

interface PostSidebarProps {
  /** Article slug: becomes `?origen=` on /contact. */
  slug: string;
  /** Form option for the article's service (`ruta-datos-ia`, `ai-first-move`), if any. */
  interes?: string;
}

export function PostSidebar({ slug, interes }: PostSidebarProps) {
  const t = useTranslations("blog.postSidebar");
  const query = new URLSearchParams({ origen: slug });
  if (interes) query.set("interes", interes);

  return (
    <m.div
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-80px" }}
      className="lg:sticky lg:top-20"
    >
      <div className="rounded-xl border border-border bg-card p-6 space-y-4">
        <div>
          <h3 className="text-xl font-bold text-foreground leading-snug mb-2">
            {t("heading")}
          </h3>
          <p className="text-sm text-muted-foreground">
            {t("description")}
          </p>
        </div>

        <Button asChild size="lg" className="w-full">
          <Link href={`/contact?${query.toString()}`}>{t("submitLabel")}</Link>
        </Button>

        <p className="text-xs text-muted-foreground text-center">
          {t("disclaimer")}
        </p>
      </div>
    </m.div>
  );
}
