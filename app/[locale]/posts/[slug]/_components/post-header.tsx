import Image from "next/image";
import { ArrowLeft } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { Badge } from "@/components/ui/badge";
import { LinkedInIcon } from "@/components/icons/linkedin";
import { PostThumbnail } from "@/components/posts/post-card";
import { cn } from "@/lib/utils";
import type { Post } from "@/types/blog/post";
import type { PostAuthor } from "@/types/blog/author";

export function PostHeader({
  post,
  author,
  authorRole,
  linkedinLabel,
  date,
  categoryName,
  backLabel,
}: {
  post: Post;
  author?: PostAuthor;
  authorRole?: string;
  linkedinLabel?: string;
  date: string;
  categoryName?: string;
  backLabel: string;
}) {
  const hasImage = Boolean(post.featuredMediaSourceUrl);

  return (
    <section className="bg-section-light px-4 pt-10 pb-10 md:pt-16 md:pb-16">
      <div
        className={cn(
          "container max-w-6xl gap-8 lg:gap-12",
          hasImage
            ? "grid lg:grid-cols-[minmax(0,1fr)_minmax(0,45%)] lg:items-center"
            : "flex flex-col",
        )}
      >
        <div className="flex flex-col gap-5 md:gap-6">
          <Link
            href="/posts"
            className="inline-flex items-center gap-1.5 self-start text-sm font-semibold text-primary hover:underline underline-offset-4"
          >
            <ArrowLeft className="size-4" aria-hidden="true" />
            {backLabel}
          </Link>

          {categoryName && (
            <Badge variant="outline" className="self-start">
              <Link
                href={{
                  pathname: "/posts",
                  query: { category: post.category },
                }}
              >
                {categoryName}
              </Link>
            </Badge>
          )}

          <h1
            className={cn(
              "text-3xl leading-tight",
              hasImage ? "md:text-5xl" : "md:text-6xl",
            )}
            dangerouslySetInnerHTML={{ __html: post.title }}
          />

          {post.excerpt && (
            <p className="text-base md:text-xl text-muted-foreground max-w-4xl">
              {post.excerpt}
            </p>
          )}

          <div className="flex items-center gap-3">
            {author?.photo ? (
              <Image
                src={author.photo}
                alt={author.name}
                width={56}
                height={56}
                className="size-14 shrink-0 rounded-full object-cover"
              />
            ) : (
              <div
                className="flex size-14 shrink-0 items-center justify-center rounded-full bg-cabana-navy text-lg font-bold text-white"
                aria-hidden="true"
              >
                {post.author?.charAt(0).toUpperCase()}
              </div>
            )}
            <div className="flex flex-col text-sm">
              {author?.linkedin ? (
                <a
                  href={author.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={linkedinLabel}
                  className="inline-flex items-center gap-1.5 self-start rounded-sm font-semibold text-foreground hover:text-primary hover:underline underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  {post.author}
                  <LinkedInIcon className="size-4 text-primary" />
                </a>
              ) : (
                <span className="font-semibold text-foreground">
                  {post.author}
                </span>
              )}
              {authorRole && (
                <span className="text-muted-foreground">{authorRole}</span>
              )}
              <time dateTime={post.date} className="text-muted-foreground">
                {date}
              </time>
            </div>
          </div>
        </div>

        {hasImage && (
          <PostThumbnail
            post={post}
            className="aspect-video"
            sizes="(min-width: 1024px) 540px, 100vw"
            priority
          />
        )}
      </div>
    </section>
  );
}
