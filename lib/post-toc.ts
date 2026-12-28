import { readFile } from "node:fs/promises";
import path from "node:path";

export interface TocItem {
  id: string;
  text: string;
}

export const slugifyHeading = (text: string): string =>
  text
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

/** Drops the inline Markdown a heading can carry (bold, italics, code, links). */
const plainText = (markdown: string): string =>
  markdown
    .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
    .replace(/[*_`]/g, "")
    .trim();

/**
 * Main sections of an article: its `##` headings, or the `###` ones when the
 * article has no `##`. Ids match the ones the page gives to its headings.
 */
export async function getPostToc(slug: string): Promise<TocItem[]> {
  const source = await readFile(path.join(process.cwd(), "content/es", `${slug}.mdx`), "utf8");
  const headings = (level: number) =>
    [...source.matchAll(new RegExp(`^#{${level}} +(.+)$`, "gm"))].map(([, raw]) => {
      const text = plainText(raw);
      return { id: slugifyHeading(text), text };
    });

  const sections = headings(2);
  return sections.length > 0 ? sections : headings(3);
}
