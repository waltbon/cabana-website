import { ArrowRight } from "lucide-react";
// Posts exist only in Spanish: a link without locale prefix avoids the /en redirect.
import Link from "next/link";
import type { Post } from "@/types/blog/post";

/** Articles that answer one reader need: heading on the left, text rows on the right. */
export function PostNeedGroup({ title, posts }: { title: string; posts: Post[] }) {
  return (
    <section className="grid gap-4 border-t border-border pt-6 lg:grid-cols-[320px_minmax(0,1fr)] lg:gap-12 lg:pt-10">
      <h2 className="text-2xl md:text-3xl">{title}</h2>
      <ul className="flex flex-col gap-3 md:gap-6">
        {posts.map((post) => (
          <li key={post.slug}>
            <Link
              href={`/posts/${post.slug}`}
              className="group flex min-h-11 items-center gap-4 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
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
