import { MetadataRoute } from "next";
import { POSTS } from "@/data/blog";
import { siteConfig } from "@/site.config";

const domain = siteConfig.site_domain;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const posts = POSTS;

  const staticUrls: MetadataRoute.Sitemap = [
    // Spanish (default locale, no prefix)
    { url: `${domain}/`, changeFrequency: "monthly", priority: 1 },
    { url: `${domain}/como-trabajamos`, changeFrequency: "monthly", priority: 0.9 },
    { url: `${domain}/services/data-analytics-use-case`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${domain}/services/data-health-check`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${domain}/lo-que-hacemos`, changeFrequency: "monthly", priority: 0.9 },
    { url: `${domain}/lo-que-hacemos/modernizacion-de-datos`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${domain}/lo-que-hacemos/conocimiento-empresarial`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${domain}/lo-que-hacemos/ciencia-de-datos-y-machine-learning`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${domain}/lo-que-hacemos/automatizacion-con-agentes-de-ia`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${domain}/lo-que-hacemos/productos-digitales`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${domain}/contact`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${domain}/careers`, changeFrequency: "weekly", priority: 0.7 },
    { url: `${domain}/ruta-de-datos-e-ia`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${domain}/ai-first-move`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${domain}/privacidad`, changeFrequency: "yearly", priority: 0.3 },
    // case-studies not yet approved by customer — omit until launched
    { url: `${domain}/posts`, changeFrequency: "weekly", priority: 0.8 },
    // English locale (/en/ prefix)
    { url: `${domain}/en`, changeFrequency: "monthly", priority: 1 },
    { url: `${domain}/en/how-we-work`, changeFrequency: "monthly", priority: 0.9 },
    { url: `${domain}/en/ai-first-move`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${domain}/en/services/data-analytics-use-case`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${domain}/en/services/data-health-check`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${domain}/en/lo-que-hacemos`, changeFrequency: "monthly", priority: 0.9 },
    { url: `${domain}/en/lo-que-hacemos/modernizacion-de-datos`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${domain}/en/lo-que-hacemos/conocimiento-empresarial`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${domain}/en/lo-que-hacemos/ciencia-de-datos-y-machine-learning`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${domain}/en/lo-que-hacemos/automatizacion-con-agentes-de-ia`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${domain}/en/lo-que-hacemos/productos-digitales`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${domain}/en/contact`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${domain}/en/privacidad`, changeFrequency: "yearly", priority: 0.3 },
    // case-studies not yet approved by customer — omit until launched
    { url: `${domain}/en/posts`, changeFrequency: "weekly", priority: 0.8 },
  ];

  const postUrls: MetadataRoute.Sitemap = posts.map((post) => ({
    url: `${domain}/posts/${post.slug}`,
    lastModified: new Date(post.modified),
    changeFrequency: "weekly",
    priority: 0.7,
  }));

  return [...staticUrls, ...postUrls];
}
