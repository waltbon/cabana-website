import { getTranslations } from "next-intl/server";

// /ruta-de-datos-e-ia lives outside [locale] routing and is Spanish-only.
export const RUTA_DATOS_IA_LOCALE = "es";

export function getRutaDatosIaTranslations(section: string) {
  return getTranslations({
    locale: RUTA_DATOS_IA_LOCALE,
    namespace: `rutaDatosIa.${section}`,
  });
}

