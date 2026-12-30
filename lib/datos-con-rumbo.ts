export const DATOS_CON_RUMBO_PATH = "/datos-con-rumbo";

/**
 * The workshop is not approved for publication yet: in production the page
 * answers 404, and the home block, the contact option, the sitemap and
 * llms.txt leave it out. To publish it, replace this value with `true`.
 */
export const DATOS_CON_RUMBO_VISIBLE = process.env.VERCEL_ENV !== "production";
