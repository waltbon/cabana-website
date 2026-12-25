import type { CSSProperties } from "react";
import Image from "next/image";
import { getTranslations } from "next-intl/server";
import { cn } from "@/lib/utils";

/**
 * Sizes give every logo a similar visual weight (a shared box makes wide marks
 * look small). Black marks alternate with gray ones.
 */
const clients = [
  { name: "CIISA", logo: "/clients/ciisa.png", width: 123, height: 26 },
  { name: "FIFCO", logo: "/clients/fifco.png", width: 93, height: 34 },
  { name: "Orson", logo: "/clients/orson.png", width: 106, height: 26 },
  { name: "Sirú", logo: "/clients/siru.png", width: 84, height: 38 },
  { name: "London Media", logo: "/clients/london-media.png", width: 121, height: 26 },
  { name: "MadGroup", logo: "/clients/mad-group.png", width: 88, height: 39 },
  { name: "Huli", logo: "/clients/huli.png", width: 107, height: 30 },
  { name: "Zeta Fluid Technologies", logo: "/clients/zeta-fluid.png", width: 106, height: 46 },
];

/**
 * Client logos right under the hero (design: PG/index). Rows of 3, 2
 * and 3 on mobile, two rows of 4 on tablet and a single line from lg.
 */
export async function ClientsSection() {
  const t = await getTranslations("inicio.clients");

  return (
    <section className="border-b bg-background py-10 lg:py-9">
      <div className="container flex flex-col gap-6">
        <h2 className="text-center text-sm font-semibold text-muted-foreground">
          {t("title")}
        </h2>
        <ul className="grid grid-cols-6 items-center gap-x-4 gap-y-6 sm:grid-cols-4 lg:flex lg:justify-between lg:gap-4">
          {clients.map((client, i) => (
            <li
              key={client.name}
              className={cn(
                "flex justify-center grayscale transition-all hover:grayscale-0 sm:col-span-1 sm:justify-center",
                // The middle mobile row holds two logos, pulled to the center
                i === 3 ? "col-span-3 justify-end pr-2 sm:pr-0" : i === 4 ? "col-span-3 pl-2 justify-start sm:pl-0" : "col-span-2",
              )}
            >
              <Image
                src={client.logo}
                alt={client.name}
                width={client.width}
                height={client.height}
                style={{ "--logo-w": `${client.width}px` } as CSSProperties}
                className="h-auto w-[calc(var(--logo-w)*0.84)] max-w-full xl:w-(--logo-w)"
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
