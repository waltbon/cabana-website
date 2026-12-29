"use client";

import { useState, useSyncExternalStore } from "react";
import { Check } from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export type Topic = { title: string; lead: string; points: string[] };

const MOBILE = "(max-width: 1023px)";

function subscribe(onChange: () => void) {
  const query = window.matchMedia(MOBILE);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}

/** Open on desktop and in the server HTML; closed on mobile until the reader opens one. */
export function ArchitectureTopics({ topics }: { topics: Topic[] }) {
  const isMobile = useSyncExternalStore(
    subscribe,
    () => window.matchMedia(MOBILE).matches,
    () => false
  );
  const [chosen, setChosen] = useState<string[] | null>(null);
  const open = chosen ?? (isMobile ? [] : topics.map((topic) => topic.title));

  return (
    <Accordion type="multiple" value={open} onValueChange={setChosen} className="border-t">
      {topics.map(({ title, lead, points }) => (
        <AccordionItem
          key={title}
          value={title}
          className="relative lg:grid lg:grid-cols-[24rem_1fr] lg:gap-24 lg:py-8"
        >
          <AccordionTrigger className="min-h-14 gap-4 text-left text-xl leading-7 font-semibold text-foreground focus-visible:ring-2 focus-visible:ring-ring lg:items-start lg:self-start lg:py-0 lg:text-2xl lg:leading-8 lg:[&>svg]:absolute lg:[&>svg]:top-10 lg:[&>svg]:right-0">
            {title}
          </AccordionTrigger>
          <AccordionContent className="flex flex-col gap-3 pb-6 text-base lg:pr-16 lg:pb-0">
            <p className="font-medium text-foreground">{lead}</p>
            <ul className="flex flex-col gap-3 text-muted-foreground">
              {points.map((point) => (
                <li key={point} className="flex gap-3">
                  <Check className="mt-1 size-4 shrink-0 text-primary" aria-hidden />
                  {point}
                </li>
              ))}
            </ul>
          </AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
}
