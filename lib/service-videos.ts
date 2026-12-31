import { siteConfig } from "@/site.config";
import { DATOS_CON_RUMBO_VISIBLE } from "./datos-con-rumbo";

type Video = {
  src: string | null;
  /** Namespace with the title, the description and the full text on screen */
  messages: string;
  /** A frame of the video, 16:9 */
  poster: string;
  /** ISO 8601 */
  duration: string;
  uploadDate: string;
};

/**
 * Service videos without audio track (Spanish only, so /en never offers them).
 * The keys are the value of `video` in the `video_inicio` and `video_fin`
 * events, and of `interes` in the contact link. The files live in
 * media.cabanadata.com, not in this repo.
 *
 * `src: null` hides the section. To replace a video, also export its poster and
 * review `<messages>`: it repeats the duration and all the text on screen.
 */
const videos = {
  "ruta-datos-ia": {
    src: "https://media.cabanadata.com/guias/ruta-de-datos-e-ia-60s.mp4",
    messages: "rutaDatosIa.video",
    poster: "/ruta-ai/video-portada.webp",
    duration: "PT60S",
    uploadDate: "2026-12-30T22:43:17-06:00",
  },
  "ai-first-move": {
    src: "https://media.cabanadata.com/guias/ai-first-move-60s.mp4",
    messages: "aiFirstMove.video",
    poster: "/ai-first-move/video-portada.webp",
    duration: "PT60S",
    uploadDate: "2026-12-30T22:35:40-06:00",
  },
  "datos-con-rumbo": {
    src: DATOS_CON_RUMBO_VISIBLE
      ? "https://media.cabanadata.com/guias/datos-con-rumbo-la-ruta-60s.mp4"
      : null,
    messages: "datosConRumbo.video",
    poster: "/datos-con-rumbo/video-portada.webp",
    duration: "PT60S",
    uploadDate: "2026-12-30T22:26:51-06:00",
  },
} satisfies Record<string, Video>;

export type VideoId = keyof typeof videos;

export function getVideo(id: VideoId, locale: string) {
  const video: Video = videos[id];
  return locale === "es" && video.src ? { ...video, src: video.src } : null;
}

/** VideoObject schema of a service video, or `null` when the locale has none. */
export function videoSchema(
  id: VideoId,
  locale: string,
  { name, description }: { name: string; description: string },
) {
  const video = getVideo(id, locale);
  if (!video) return null;

  return {
    "@context": "https://schema.org",
    "@type": "VideoObject",
    name,
    description,
    thumbnailUrl: `${siteConfig.site_domain}${video.poster}`,
    contentUrl: video.src,
    uploadDate: video.uploadDate,
    duration: video.duration,
    inLanguage: locale,
  };
}
