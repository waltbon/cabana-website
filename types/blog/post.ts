import { PostCategoryType } from "@/data/blog/categories.data";
import { PostCategory } from "./category";
import { PostTypeType } from "@/data/blog/post-type.data";
import { PostNeed } from "@/data/blog/needs.data";

/** Blog service id. The post sidebar turns it into the form's `?interes=` value with `parseInteres`. */
export type PostService = "ruta-ia" | "ai-first-move";

export interface Post {                                                                                                    
    slug: string;
    /** Reader need that groups the post in the archive. */
    need: PostNeed;
    /** Word drawn on the cover while the post has no image. */
    coverWord: string;
    title: string;
    date: string;                                                                                                 
    modified: string;                                                                                             
    author: string;
    category: PostCategoryType;
    type: PostTypeType;
    featuredMediaSourceUrl: string | null;                                                                                                                                                                                              
    excerpt: string;
    /** Service the post's CTA and sidebar point to. Defaults to Ruta de Datos e IA. */
    service?: PostService;
    cta?: {
      title: string;
      description: string;
      url: string;
    }
  }    