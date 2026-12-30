/** A link, or a group of links that opens as a dropdown. Keys are texts of `nav`. */
export type MenuItem = string | { children: Record<string, string> };

/** Each service also has a `<key>Description` text, shown in the dropdown. */
export const services = {
  rutaDatosIa: "/ruta-de-datos-e-ia",
  aiFirstMove: "/ai-first-move",
};

export const mainMenu: Record<string, MenuItem> = {
  home: "/",
  services: { children: services },
  whatWeDo: "/lo-que-hacemos",
  about: "/como-trabajamos",
  // caseStudies: "/case-studies",
  // careers: "/careers",
  blog: "/posts",
  contact: "/contact",
};
