import { ArrowRight } from "lucide-react";
import { getTranslations } from "next-intl/server";
// Posts exist only in Spanish: a link without locale prefix avoids the /en redirect.
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { getCategoryBySlug, formatPostDate } from "@/lib/blog";
import type { Post } from "@/types/blog/post";

export async function FeaturedPost({ post, locale }: { post: Post; locale: string }) {
  const t = await getTranslations("blog");
  const category = getCategoryBySlug(post.category);

  return (
    <Link
      href={`/posts/${post.slug}`}
      className="group block rounded-xl border border-border bg-section-light p-6 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring lg:p-12"
    >
      <div className="flex flex-col gap-4">
        <div className="flex flex-wrap gap-2">
          <Badge variant="green">{t("featured")}</Badge>
          {category && <Badge variant="outline">{category.name}</Badge>}
        </div>
        <h2
          className="text-2xl md:text-4xl group-hover:text-primary transition-colors"
          dangerouslySetInnerHTML={{ __html: post.title }}
        />
        <p className="text-base md:text-lg text-muted-foreground">{post.excerpt}</p>
        <div className="flex items-center gap-6 text-sm">
          <time dateTime={post.date} className="text-muted-foreground">
            {formatPostDate(post.date, locale)}
          </time>
          <span className="inline-flex items-center gap-1.5 font-semibold text-primary">
            {t("readArticle")}
            <ArrowRight className="size-4" aria-hidden="true" />
          </span>
        </div>
      </div>
    </Link>
  );
}
