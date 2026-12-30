import { CircleCheck } from "lucide-react";
import { cn } from "@/lib/utils";

interface TrustBlockProps {
  title: string;
  items: string[];
  className?: string;
}

/** "Qué recibe en la llamada", on the dark band: plain HTML text so crawlers and AI read it. */
export function TrustBlock({ title, items, className }: TrustBlockProps) {
  return (
    <section aria-labelledby="trust-title" className={cn("flex flex-col gap-3.5", className)}>
      <h2 id="trust-title" className="!text-base !font-semibold !leading-snug text-white">
        {title}
      </h2>
      <ul className="flex flex-col gap-3.5">
        {items.map((item) => (
          <li key={item} className="flex items-center gap-3">
            <CircleCheck aria-hidden="true" className="size-5.5 shrink-0 text-cabana-green" />
            <span className="text-base text-slate-200 lg:text-lg">{item}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
