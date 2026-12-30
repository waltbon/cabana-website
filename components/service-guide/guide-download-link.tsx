"use client";

import type { ComponentProps } from "react";
import { track } from "@/lib/analytics";
import type { GuideId } from "@/lib/service-guides";

/**
 * Link to a PDF guide that reports which guide and from which section it was
 * downloaded from. Opens in a new tab because browsers ignore `download` on
 * files from another domain.
 */
export function GuideDownloadLink({
  guide,
  section,
  ...props
}: ComponentProps<"a"> & {
  guide: GuideId;
  section: "portada" | "guia" | "cierre" | "barra" | "footer";
}) {
  return (
    <a
      {...props}
      target="_blank"
      rel="noopener"
      onClick={() => track("guia_descarga", { guia: guide, seccion: section })}
    />
  );
}
