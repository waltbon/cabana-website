import Image from "next/image";
// Posts exist only in Spanish: a link without locale prefix avoids the /en redirect.
import Link from "next/link";

import { Badge } from "@/components/ui/badge";
import { Post } from "@/types/blog/post";
import { getCategoryBySlug, formatPostDate } from "@/lib/blog";
import { cn } from "@/lib/utils";

export function PostThumbnail({
  post,
  className,
  sizes = "(min-width: 768px) 33vw, 100vw",
  priority,
}: {
  post: Post;
  className?: string;
  sizes?: string;
  priority?: boolean;
}) {
  const isAi = post.category === "ai";

  return (
    <div
      className={cn(
        "@container relative w-full overflow-hidden rounded-xl",
        post.featuredMediaSourceUrl
          ? "border border-border bg-background"
          : isAi
            ? "bg-cabana-dark text-cabana-green"
            : "bg-cabana-light text-cabana-blue",
        className
      )}
    >
      {post.featuredMediaSourceUrl ? (
        <Image
          className="object-cover transition-transform duration-300 group-hover:scale-105"
          src={post.featuredMediaSourceUrl}
          alt={post.title}
          fill
          sizes={sizes}
          priority={priority}
        />
      ) : (
        <span
          className="absolute inset-x-0 bottom-0 p-3 text-lg font-bold leading-tight @3xs:p-5 @3xs:text-2xl @xs:p-6 @xs:text-4xl"
          aria-hidden="true"
        >
          {post.coverWord}
        </span>
      )}
    </div>
  );
}

export function PostCard({ post, locale }: { post: Post; locale: string }) {
  const category = getCategoryBySlug(post.category);

  return (
    <Link href={`/posts/${post.slug}`} className="group flex flex-col gap-4 not-prose">
      <PostThumbnail post={post} className="aspect-video" />
      <div className="flex flex-col gap-2">
        {category && (
          <Badge variant="outline" className="self-start">
            {category.name}
          </Badge>
        )}
        <h3
          className="text-xl leading-snug group-hover:text-primary transition-colors"
          dangerouslySetInnerHTML={{ __html: post.title }}
        />
        <p className="text-sm text-muted-foreground line-clamp-2">{post.excerpt}</p>
        <time dateTime={post.date} className="text-xs text-muted-foreground">
          {formatPostDate(post.date, locale)}
        </time>
      </div>
    </Link>
  );
}
