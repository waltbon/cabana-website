"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";
import { ILUSTRACIONES, type IlustracionSlug } from "./registry";

type Props = {
  slug: IlustracionSlug;
  src: string;
  alt?: string;
  sizes: string;
  /** Classes for the <figure> (its width is the illustration's width). */
  className?: string;
  /**
   * "contain": fill the parent box like object-contain. The parent must have a
   * definite size; the figure takes exactly the illustration's box inside it,
   * so the animated layer lines up with the image.
   */
  fit?: "width" | "contain";
};

/**
 * Doodle illustration with its animated layer: the real <img> stays in the
 * HTML (alt, LCP) and, once the browser is idle, the package script adds an
 * aria-hidden layer cut from that same image. Skipped with reduced motion.
 */
export function IlustracionAnimada({ slug, src, alt = "", sizes, className, fit = "width" }: Props) {
  const ref = useRef<HTMLElement>(null);
  const cfg = ILUSTRACIONES[slug];

  useEffect(() => {
    const fig = ref.current;
    if (!fig) return;
    const run = () => cfg.init(fig);
    if ("requestIdleCallback" in window) {
      const id = window.requestIdleCallback(run, { timeout: 1500 });
      return () => window.cancelIdleCallback(id);
    }
    const t = setTimeout(run, 200);
    return () => clearTimeout(t);
  }, [cfg]);

  const figure = (
    <figure
      ref={ref}
      className={cn(cfg.prefix, className)}
      style={
        fit === "contain"
          ? { width: `min(100cqw, calc(100cqh * ${cfg.width} / ${cfg.height}))` }
          : undefined
      }
    >
      <Image src={src} alt={alt} width={cfg.width} height={cfg.height} sizes={sizes} />
    </figure>
  );

  if (fit === "width") return figure;
  return (
    <div className="flex size-full items-center justify-center [container-type:size]">{figure}</div>
  );
}
