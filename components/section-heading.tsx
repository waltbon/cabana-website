import type { ReactNode } from "react";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

/** Pretitle that says what the section is about, above its title. */
export function SectionHeading({
  eyebrow,
  className,
  children,
}: {
  eyebrow: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <div className={cn("flex flex-col gap-4", className)}>
      <Badge variant="pretitle" className="self-start">
        {eyebrow}
      </Badge>
      {children}
    </div>
  );
}
