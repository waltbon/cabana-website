import { MessageSquare, Server, UserCheck, Users } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { trazoTags } from "@/components/ui/trazo";

/** Same order as `clientTime.items`. */
const icons = [UserCheck, Users, MessageSquare, Server];

/** Each item reads "Rol: detalle" in the copy; the role becomes the heading. */
function splitRole(item: string) {
  const i = item.indexOf(": ");
  return { role: item.slice(0, i + 1), detail: item.slice(i + 2) };
}

export async function ClientTimeSection() {
  const t = await getTranslations("rutaDatosIa.clientTime");
  const roles = (t.raw("items") as string[]).map(splitRole);

  return (
    <section className="bg-section-slate py-16 md:py-24">
      <div className="container flex flex-col gap-8 md:gap-12">
        <h2 className="text-foreground">{t.rich("title", trazoTags)}</h2>
        <ul className="grid md:grid-cols-2 md:gap-8 lg:grid-cols-4">
          {roles.map(({ role, detail }, i) => {
            const Icon = icons[i];
            return (
              <li
                key={role}
                className="flex gap-4 border-t border-foreground py-5 md:flex-col md:border-t-2 md:pt-6 md:pb-0"
              >
                <Icon className="size-7 shrink-0 text-primary" aria-hidden />
                <div className="flex flex-col gap-1.5">
                  <h3 className="text-lg leading-6 text-foreground md:text-xl md:leading-7">
                    {role}
                  </h3>
                  <p className="text-muted-foreground md:text-lg">{detail}</p>
                </div>
              </li>
            );
          })}
        </ul>
        <p className="text-xl font-semibold text-primary md:text-2xl">{t("outro")}</p>
      </div>
    </section>
  );
}
