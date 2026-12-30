import Image from "next/image";
import { cn } from "@/lib/utils";

/**
 * Square crop of the workshop illustration: the presenter and the four people
 * at the nearest table. The file is never altered; the frame hides the rest.
 */
export function WorkshopIllustration({
  alt,
  sizes,
  className,
}: {
  alt: string;
  sizes: string;
  className?: string;
}) {
  return (
    <div className={cn("relative aspect-square overflow-hidden rounded-xl", className)}>
      <Image
        src="/datos-con-rumbo/facilitador-taller.webp"
        alt={alt}
        width={1500}
        height={2000}
        sizes={sizes}
        className="absolute -top-[68.9%] -left-[11.1%] h-auto w-[166.7%] max-w-none"
      />
    </div>
  );
}
