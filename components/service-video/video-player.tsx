"use client";

import Image from "next/image";
import { Play, RotateCcw } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { track } from "@/lib/analytics";

/** Phones, in either orientation. Tablets have room to play in the page. */
const PHONE =
  "(pointer: coarse) and (max-width: 767px), (pointer: coarse) and (max-height: 500px)";

/** iPhone only has its own full screen API, on the video element. */
type IPhoneVideo = HTMLVideoElement & { webkitExitFullscreen?: () => void };
type LockableOrientation = ScreenOrientation & {
  lock?: (orientation: "landscape") => Promise<void>;
};

/** Small text cannot be read in the page on a phone, so it fills the screen. */
async function fillPhoneScreen(video: HTMLVideoElement) {
  // iPhone does it by itself, because the video has no `playsInline`
  if (!window.matchMedia(PHONE).matches || !video.requestFullscreen) return;
  try {
    await video.requestFullscreen();
    await (screen.orientation as LockableOrientation).lock?.("landscape");
  } catch {
    // Not allowed or not supported: it keeps playing where it is
  }
}

/**
 * 16:9 video without audio track behind a cover. Nothing of the video is
 * downloaded until the person plays it. When it ends the cover comes back, so
 * a button drawn in the last frame is never left on screen.
 */
export function VideoPlayer({
  id,
  src,
  poster,
  title,
  playLabel,
  replayLabel,
  sizes,
}: {
  /** Value of `video` in the `video_inicio` and `video_fin` events. */
  id: string;
  src: string;
  poster: string;
  title: string;
  playLabel: string;
  replayLabel: string;
  sizes: string;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const coverRef = useRef<HTMLButtonElement>(null);
  const [playing, setPlaying] = useState(false);
  const [ended, setEnded] = useState(false);

  // The cover and the video take turns: keep the keyboard on the visible one
  useEffect(() => {
    if (playing) videoRef.current?.focus({ preventScroll: true });
    else if (ended) coverRef.current?.focus({ preventScroll: true });
  }, [playing, ended]);

  function play() {
    const video = videoRef.current;
    if (!video) return;
    setPlaying(true);
    // Both need the click, so they start together
    video
      .play()
      .then(() => track("video_inicio", { video: id }))
      .catch(() => {
        // Closing the full screen while it loads also rejects: keep the controls
        if (video.error) setPlaying(false);
      });
    void fillPhoneScreen(video);
  }

  function handleEnded() {
    const video = videoRef.current as IPhoneVideo | null;
    track("video_fin", { video: id });
    if (document.fullscreenElement) void document.exitFullscreen().catch(() => {});
    else video?.webkitExitFullscreen?.();
    setEnded(true);
    setPlaying(false);
  }

  const Icon = ended ? RotateCcw : Play;

  return (
    <div className="relative aspect-video overflow-hidden rounded-xl bg-cabana-dark">
      <video
        ref={videoRef}
        src={src}
        preload="none"
        controls
        aria-label={title}
        inert={!playing}
        onEnded={handleEnded}
        className="size-full [&::-webkit-media-controls-mute-button]:hidden [&::-webkit-media-controls-volume-slider]:hidden"
      />
      {!playing && (
        <button
          ref={coverRef}
          type="button"
          onClick={play}
          className="group absolute inset-0 cursor-pointer rounded-xl focus-visible:ring-4 focus-visible:ring-cabana-green focus-visible:outline-none focus-visible:ring-inset"
        >
          <Image src={poster} alt="" fill sizes={sizes} className="object-cover" />
          <span className="absolute bottom-[5%] left-[5%] inline-flex h-11 items-center gap-2.5 rounded-full bg-cabana-green px-4.5 font-semibold text-cabana-dark transition-colors group-hover:bg-white md:bottom-[8%] md:h-13 md:px-6 md:text-lg">
            <Icon className={ended ? "size-4.5" : "size-4.5 fill-current"} aria-hidden />
            {ended ? replayLabel : playLabel}
          </span>
        </button>
      )}
    </div>
  );
}
