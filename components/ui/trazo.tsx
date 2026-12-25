import { Children, type ReactNode } from "react";

/** Longer keywords do not fit in one line on mobile, so they are allowed to wrap. */
const MAX_NOWRAP_CHARS = 22;

/**
 * Keyword of a section title underlined with a hand-drawn green stroke
 * (H2 option 2, CH-inicio-h2-cards). Use through `trazoTags` with t.rich:
 * the keyword is marked as <k>…</k> in messages/*.json.
 */
export function Trazo({ children }: { children: ReactNode }) {
  // Long keywords wrap, with the same stroke under each line (app/globals.css).
  // Words of one or two letters stay with the next one: no stroke under a lone "a".
  const text = Children.toArray(children).join("");
  if (text.length > MAX_NOWRAP_CHARS) {
    return (
      <span className="trazo-multilinea">
        {text.replace(/(^|\s)(\p{L}{1,2}) /gu, "$1$2\u00a0")}
      </span>
    );
  }

  return (
    <span className="relative inline-block whitespace-nowrap">
      {children}
      <svg
        aria-hidden
        viewBox="0 0 200 14"
        preserveAspectRatio="none"
        className="pointer-events-none absolute -bottom-2.5 left-0 h-3 w-full text-cabana-green"
      >
        <path
          d="M3 9.5C28 5.5 52 4 78 6.5S130 11.5 156 8.5C172 6.6 186 5.4 197 6"
          fill="none"
          stroke="currentColor"
          strokeWidth="4"
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
    </span>
  );
}

export const trazoTags = { k: (chunks: ReactNode) => <Trazo>{chunks}</Trazo> };
