"use client";

import { useEffect, useState, type ReactNode } from "react";
import { cn } from "@/lib/utils";

/**
 * Bar fixed to the bottom of the phone screen, from the end of `afterId` until
 * `untilId` comes into view. From `sm` up the nav already keeps the same button
 * in sight. The cookie notice uses the same spot, so the bar waits for it.
 */
export function StickyBar({
  afterId,
  untilId,
  children,
}: {
  afterId: string;
  untilId: string;
  children: ReactNode;
}) {
  const [started, setStarted] = useState(false);
  const [ended, setEnded] = useState(false);
  const visible = started && !ended;

  useEffect(() => {
    const after = document.getElementById(afterId);
    const until = document.getElementById(untilId);
    if (!after || !until) return;

    const observer = new IntersectionObserver((entries) => {
      for (const { target, isIntersecting, boundingClientRect } of entries) {
        const passed = boundingClientRect.top < 0;
        if (target === after) setStarted(!isIntersecting && passed);
        else setEnded(isIntersecting || passed);
      }
    });
    observer.observe(after);
    observer.observe(until);
    return () => observer.disconnect();
  }, [afterId, untilId]);

  return (
    <div
      inert={!visible}
      className={cn(
        "fixed inset-x-0 bottom-0 z-40 flex gap-2 border-t bg-background px-4 py-3 shadow-lg transition-[translate,visibility] duration-200 motion-reduce:transition-none sm:hidden [html[data-cookie-banner]_&]:hidden",
        visible ? "visible translate-y-0" : "invisible translate-y-full",
      )}
    >
      {children}
    </div>
  );
}
