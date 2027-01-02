import { getTranslations } from "next-intl/server";
import type { Metadata } from "next";

import { SearchInput } from "@/components/posts/search-input";
import { CTASection } from "@/components/capacidades/cta-section";
import { POST_NEEDS } from "@/data/blog/needs.data";
import { getPosts } from "@/lib/blog";
import { POST_SERVICES } from "@/lib/blog-services";
import { siteConfig } from "@/site.config";

import { PostsHeader } from "./_components/posts-header";
import { CategoryChips } from "./_components/category-chips";
import { FeaturedPost } from "./_components/featured-post";
import { PostNeedGroup } from "./_components/post-need-group";
import { shareImages } from "@/lib/share-image";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const isEn = locale !== "es";
  return {
    title: isEn
      ? "Blog | Data Engineering and AI"
      : "Blog | Ingeniería de Datos e IA",
    description: isEn
      ? "Articles on data engineering, AI adoption, and architecture from the Cabana Data team."
      : "Artículos sobre ingeniería de datos, adopción de IA y arquitectura del equipo de Cabana Data.",
    alternates: {
      canonical: locale === "es" ? "/posts" : `/${locale}/posts`,
      languages: {
        es: "/posts",
        en: "/en/posts",
        "x-default": "/posts",
      },
    },
    openGraph: {
      images: shareImages(locale),
      url: locale === "es" ? `${siteConfig.site_domain}/posts` : `${siteConfig.site_domain}/${locale}/posts`,
    },
  };
}

export const dynamic = "auto";
export const revalidate = 600;

export default async function Page({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ category?: string; search?: string }>;
}) {
  const { locale } = await params;
  const { category, search } = await searchParams;
  const t = await getTranslations("blog");

  const [featured, ...rest] = getPosts({ category, search });
  const groups = POST_NEEDS.map((need) => ({
    need,
    posts: rest.filter((post) => post.need === need),
  })).filter(({ posts }) => posts.length > 0);
  const cta = POST_SERVICES["ruta-ia"];

  return (
    <>
      <PostsHeader />

      <section className="px-4 pt-12 pb-16 md:pb-24">
        <div className="container flex flex-col gap-10 md:gap-14">
          <div className="flex flex-col-reverse gap-4 lg:flex-row lg:items-center lg:justify-between">
            <CategoryChips selected={category} search={search} />
            <SearchInput defaultValue={search} />
          </div>

          {featured ? (
            <>
              <FeaturedPost post={featured} locale={locale} />

              {groups.map(({ need, posts }) => (
                <PostNeedGroup key={need} title={t(`needs.${need}`)} posts={posts} />
              ))}
            </>
          ) : (
            <div className="flex h-24 w-full items-center justify-center rounded-xl border bg-section-light">
              <p className="text-muted-foreground">{t("empty")}</p>
            </div>
          )}
        </div>
      </section>

      <CTASection
        namespace={`blog.cta.${cta.key}`}
        href={cta.href}
        className="bg-section-light"
      />
    </>
  );
}
