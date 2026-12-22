import type { ReactNode } from "react";
import { trazoTags } from "@/components/ui/trazo";
import { KeyRound, UserCheck, Users, Wrench, type LucideIcon } from "lucide-react";
import { getTranslations } from "next-intl/server";

// Order matches `comoTrabajamos.clientRole.items`
const icons: LucideIcon[] = [UserCheck, Users, Wrench, KeyRound];

const boldTags = {
  b: (chunks: ReactNode) => <strong className="font-semibold text-foreground">{chunks}</strong>,
};

/** What the project asks from the client's company. */
export async function ClientRoleSection() {
  const t = await getTranslations("comoTrabajamos.clientRole");

  return (
    <section className="bg-section-light py-16 md:py-24">
      <div className="container flex flex-col gap-8 md:gap-10">
        <div className="flex flex-col gap-3">
          <h2 className="text-foreground">{t.rich("title", trazoTags)}</h2>
          <p className="text-lg text-muted-foreground">{t("intro")}</p>
        </div>
        <ul className="grid gap-4 md:grid-cols-2">
          {icons.map((Icon, i) => (
            <li key={i} className="flex items-center gap-5 rounded-xl border bg-card p-6">
              <span
                aria-hidden
                className="flex size-12 shrink-0 items-center justify-center rounded-full bg-cabana-navy text-cabana-green"
              >
                <Icon className="size-5" />
              </span>
              <p className="text-lg text-muted-foreground">{t.rich(`items.${i}`, boldTags)}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
