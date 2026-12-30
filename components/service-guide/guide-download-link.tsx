"use client";

import type { ComponentProps } from "react";
import { track } from "@/lib/analytics";
import type { GuideId } from "@/lib/service-guides";

/** Link to a PDF guide that reports which guide and from which section it was downloaded from. */
export function GuideDownloadLink({
  guide,
  section,
  ...props
}: ComponentProps<"a"> & { guide: GuideId; section: "guia" | "cierre" | "barra" }) {
  return (
    <a
      {...props}
      download
      onClick={() => track("guia_descarga", { guia: guide, seccion: section })}
    />
  );
}
