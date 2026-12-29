/**
 * Service guide in PDF (Spanish only, so /en never offers it).
 *
 * `null` hides the download section, the link in the closing block and the
 * button of the phone bar. To publish it, in the same PR:
 * 1. Add the approved file to `public/guias/ruta-de-datos-e-ia.pdf`.
 * 2. Export its cover and the investment roadmap page (1200x927) to
 *    `public/ruta-ai/guia-portada.webp` and `public/ruta-ai/guia-ejemplo.webp`.
 * 3. Set this to "/guias/ruta-de-datos-e-ia.pdf" and check the page count in
 *    `rutaDatosIa.guide.note`.
 */
const GUIDE_HREF: string | null = null;

export function getGuideHref(locale: string) {
  return locale === "es" ? GUIDE_HREF : null;
}
