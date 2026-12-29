import Image from "next/image";
import {
  ArrowDown,
  BriefcaseBusiness,
  Building2,
  Handshake,
  MapPin,
  Megaphone,
  Server,
} from "lucide-react";
import { getTranslations } from "next-intl/server";

type Item = { label: string; value: string };
type Reader = { title: string; body: string };

/** Same order as `profile.items`. */
const icons = [Building2, Megaphone, MapPin, Handshake];

/** Same order as `profile.readers`. */
const readerLinks = [
  { href: "#situacion", Icon: BriefcaseBusiness },
  { href: "#arquitectura", Icon: Server },
];

export async function ProfileSection() {
  const t = await getTranslations("casoLondon.profile");
  const items = t.raw("items") as Item[];
  const readers = t.raw("readers") as Reader[];

  return (
    <section className="bg-section-light py-10 md:py-14">
      <div className="container flex flex-col gap-8">
        <div className="grid items-center gap-8 rounded-xl border bg-card p-6 md:p-8 lg:grid-cols-[12.5rem_1fr] lg:gap-10">
          <Image
            src="/clients/london-media.png"
            alt={t("logoAlt")}
            width={2804}
            height={609}
            sizes="200px"
            className="mx-auto h-auto w-50"
          />
          <dl className="grid gap-5 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_0.8fr_1.1fr] lg:gap-6">
            {items.map(({ label, value }, i) => {
              const Icon = icons[i];
              return (
                <div key={label} className="flex gap-3">
                  <Icon className="mt-0.5 size-5 shrink-0 text-primary" aria-hidden />
                  <div className="flex flex-col gap-1">
                    <dt className="text-sm text-muted-foreground">{label}</dt>
                    <dd className="font-semibold text-foreground">{value}</dd>
                  </div>
                </div>
              );
            })}
          </dl>
        </div>
        <ul className="grid gap-6 md:grid-cols-2">
          {readers.map(({ title, body }, i) => {
            const { href, Icon } = readerLinks[i];
            return (
              <li key={href}>
                <a
                  href={href}
                  className="group flex items-center gap-4 rounded-sm focus-visible:ring-2 focus-visible:ring-ring md:gap-5"
                >
                  <span className="flex size-12 shrink-0 items-center justify-center rounded-full bg-cabana-green text-cabana-dark">
                    <Icon className="size-5.5" aria-hidden />
                  </span>
                  <span className="flex flex-col gap-0.5">
                    <span className="flex items-center gap-2 text-lg font-semibold text-primary group-hover:underline">
                      {title}
                      <ArrowDown className="size-4" aria-hidden />
                    </span>
                    <span className="text-muted-foreground">{body}</span>
                  </span>
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
