type Guide = { href: string | null; messages: string; cover: string; example: string };

/**
 * Service guides in PDF (Spanish only, so /en never offers them). The keys are
 * the value of `guia` in the `guia_descarga` event. The files live in
 * media.cabanadata.com, not in this repo.
 *
 * `href: null` hides the download section and every link to that guide. To
 * replace a guide, also export its cover and the example page (1200x927) to the
 * paths below, and check the page count in `<messages>.note`.
 */
const guides = {
  "ruta-datos-ia": {
    href: "https://media.cabanadata.com/guias/ruta-de-datos-e-ia.pdf",
    messages: "rutaDatosIa.guide",
    cover: "/ruta-ai/guia-portada.webp",
    example: "/ruta-ai/guia-ejemplo.webp",
  },
  "ai-first-move": {
    href: "https://media.cabanadata.com/guias/ai-first-move.pdf",
    messages: "aiFirstMove.guide",
    cover: "/ai-first-move/guia-portada.webp",
    example: "/ai-first-move/guia-ejemplo.webp",
  },
} satisfies Record<string, Guide>;

export type GuideId = keyof typeof guides;

export function getGuide(id: GuideId, locale: string) {
  const guide: Guide = guides[id];
  return locale === "es" && guide.href ? { ...guide, href: guide.href } : null;
}
