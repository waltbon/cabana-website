import { ArrowRight } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { PostThumbnail } from "@/components/posts/post-card";
import type { Post } from "@/types/blog/post";

/** Articles that answer one reader need: heading on the left, compact rows on the right. */
export function PostNeedGroup({ title, posts }: { title: string; posts: Post[] }) {
  return (
    <section className="grid gap-4 border-t border-border pt-6 lg:grid-cols-[320px_minmax(0,1fr)] lg:gap-12 lg:pt-10">
      <h2 className="text-2xl md:text-3xl">{title}</h2>
      <ul className="flex flex-col gap-6">
        {posts.map((post) => (
          <li key={post.slug}>
            <Link
              href={`/posts/${post.slug}`}
              className="group flex items-center gap-3 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring md:gap-6"
            >
              <PostThumbnail
                post={post}
                className="aspect-video w-28 shrink-0 rounded-md md:w-44"
                sizes="(min-width: 768px) 176px, 112px"
              />
              <div className="flex min-w-0 flex-1 flex-col gap-1">
                <h3 className="text-base leading-snug transition-colors group-hover:text-primary md:text-xl">
                  {post.title}
                </h3>
                <p className="hidden text-sm text-muted-foreground md:block">{post.excerpt}</p>
              </div>
              <ArrowRight className="size-5 shrink-0 text-primary" aria-hidden="true" />
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
