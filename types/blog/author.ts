import { PostCategoryType } from "@/data/blog/categories.data";

export interface PostAuthor {
    slug: string;
    name: string;
    email?: string;
    /** Square photo under /public, shown as a round avatar. Authors without one show their initial. */
    photo?: string;
}
