/**
 * Service guide in PDF (Spanish only, so /en never offers it).
 *
 * `null` hides the download section, the link in the closing block and the
 * button of the phone bar. To replace the guide, also export its cover and the
 * investment roadmap page (1200x927) to `public/ruta-ai/guia-portada.webp` and
 * `guia-ejemplo.webp`, and check the page count in `rutaDatosIa.guide.note`.
 */
const GUIDE_HREF: string | null = "/guias/ruta-de-datos-e-ia.pdf";

export function getGuideHref(locale: string) {
  return locale === "es" ? GUIDE_HREF : null;
}
