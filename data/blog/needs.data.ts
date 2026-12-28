/** Reader needs that group the blog archive, in display order. Labels live in `blog.needs`. */
export const POST_NEEDS = ["decide", "prepare", "justify", "produce"] as const;

export type PostNeed = (typeof POST_NEEDS)[number];
