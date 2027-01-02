import { siteConfig } from "@/site.config";

/**
 * Share image (Open Graph / Twitter). Next.js replaces the whole `openGraph`
 * object when a page defines one, so every page that does must set
 * `images: shareImages(locale)`.
 */
export function shareImages(locale: string) {
  const lang = locale === "en" ? "en" : "es";
  return [
    { url: `/og/share-${lang}.png`, width: 1200, height: 630, alt: siteConfig.site_name },
  ];
}
