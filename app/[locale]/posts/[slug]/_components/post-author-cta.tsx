import Image from "next/image";
import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { Button } from "@/components/ui/button";
import type { PostAuthor } from "@/types/blog/author";

/** Closing contact block, signed by the author of the article. */
export async function PostAuthorCta({
  author,
  authorRole,
  contactHref,
}: {
  author?: PostAuthor;
  authorRole?: string;
  contactHref: string;
}) {
  const t = await getTranslations("blog.authorCta");

  return (
    <section className="mt-12 flex flex-col gap-4 rounded-xl border border-border bg-section-light p-6 md:flex-row md:gap-6 md:p-8">
      {author?.photo && (
        <Image
          src={author.photo}
          alt={author.name}
          width={88}
          height={88}
          className="size-16 shrink-0 rounded-full object-cover md:size-22"
        />
      )}
      <div className="flex flex-col gap-3">
        {author && (
          <p className="text-sm text-muted-foreground">
            {[author.name, authorRole].filter(Boolean).join(" · ")}
          </p>
        )}
        <h2 className="text-2xl font-semibold">{t("heading")}</h2>
        <p className="text-base text-muted-foreground">{t("description")}</p>
        <Button asChild size="lg" className="w-full md:w-auto md:self-start">
          <Link href={contactHref}>{t("button")}</Link>
        </Button>
      </div>
    </section>
  );
}
