"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { initFaro } from "./faro-engine.js";
import "./faro-animado.css";

/**
 * Animated lighthouse: keeps the real <img> (indexable, LCP) and, once the
 * browser is idle, adds an aria-hidden layer cut from that same image.
 * Respects prefers-reduced-motion and pauses off screen.
 */
export function FaroAnimado({ className, children }: { className?: string; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const fig = ref.current;
    if (!fig) return;
    const run = () => initFaro(fig);
    if ("requestIdleCallback" in window) {
      const id = window.requestIdleCallback(run, { timeout: 1500 });
      return () => window.cancelIdleCallback(id);
    }
    const t = setTimeout(run, 200);
    return () => clearTimeout(t);
  }, []);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
