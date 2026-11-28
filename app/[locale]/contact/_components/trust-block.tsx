import { CircleCheck } from "lucide-react";
import { cn } from "@/lib/utils";

interface TrustBlockProps {
  title: string;
  items: string[];
  tone: "dark" | "light";
  className?: string;
}

/** "Qué pasa después de enviar": plain HTML text so crawlers and AI read it. */
export function TrustBlock({ title, items, tone, className }: TrustBlockProps) {
  const dark = tone === "dark";
  return (
    <section
      aria-labelledby={`trust-${tone}`}
      className={cn(
        "flex flex-col gap-4",
        !dark && "rounded-md bg-section-light p-5",
        className,
      )}
    >
      <h2
        id={`trust-${tone}`}
        className={cn("!text-base !font-semibold !leading-snug", dark ? "text-white" : "text-foreground")}
      >
        {title}
      </h2>
      <ul className="flex flex-col gap-3">
        {items.map((item) => (
          <li key={item} className="flex items-start gap-2.5">
            <CircleCheck
              aria-hidden="true"
              className={cn("mt-0.5 size-5 shrink-0", dark ? "text-cabana-green" : "text-primary")}
            />
            <span className={cn("text-base leading-relaxed", dark ? "text-slate-200" : "text-foreground")}>
              {item}
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}
