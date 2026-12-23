import Link from "next/link";
import { Button } from "@/components/ui/button";
import { getRutaDatosIaTranslations } from "../lib/i18n";

export async function FinalCTASection() {
  const t = await getRutaDatosIaTranslations("cta");

  return (
    <section id="contact" className="bg-background px-4 py-12 md:py-24">
      <div className="container">
        <div className="flex flex-col items-center gap-6 rounded-xl bg-section-dark px-6 py-14 text-center md:py-24">
          <h2 className="text-gradient-cabana-light text-3xl md:text-5xl max-w-3xl">
            {t("title")}
          </h2>
          <p className="text-lg text-slate-300 max-w-2xl">{t("body")}</p>
          {/* ClickUp has no "ruta-datos-ia" option yet: keep the "ruta-ia" value until it exists. */}
          <Button asChild size="lg" className="w-full sm:w-auto">
            <Link href="/contact?interes=ruta-ia">
              {t("button")}
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
