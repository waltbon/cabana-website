/**
 * Service guide in PDF (Spanish only, so /en never offers it).
 *
 * `null` hides the download section and the link in the closing block. To
 * publish it, add the approved file to `public/guias/ruta-de-datos-e-ia.pdf`
 * and set this to "/guias/ruta-de-datos-e-ia.pdf" in the same PR.
 */
const GUIDE_HREF: string | null = null;

export function getGuideHref(locale: string) {
  return locale === "es" ? GUIDE_HREF : null;
}
