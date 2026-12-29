"use client";

import type { ComponentProps } from "react";
import { track } from "@/lib/analytics";

/** Link to the PDF guide that reports which section it was downloaded from. */
export function GuideDownloadLink({
  section,
  ...props
}: ComponentProps<"a"> & { section: "guia" | "cierre" | "barra" }) {
  return (
    <a
      {...props}
      download
      onClick={() => track("guia_descarga", { guia: "ruta-datos-ia", seccion: section })}
    />
  );
}
