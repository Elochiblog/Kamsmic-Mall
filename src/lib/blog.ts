import posts from "@/content/posts.generated.json";

/**
 * Blog posts are Markdown files in /content/blog.
 * The file name becomes the address: my-post.md → /blog/my-post
 *
 * Each file starts with:
 * ---
 * title: "Post title"
 * description: "One sentence for Google and social previews"
 * date: "2026-12-07"
 * image: "/images/front-signage.webp"   (optional)
 * draft: true                            (optional: hides the post)
 * ---
 *
 * scripts/build-posts.mjs converts them to posts.generated.json before every
 * dev and build run, so no file reading happens on the server.
 */

export type Post = {
  slug: string;
  title: string;
  description: string;
  date: string;
  image?: string;
  html: string;
};

export type PostMeta = Omit<Post, "html">;

const all = posts as Post[];

export function getAllPosts(): PostMeta[] {
  return all.map((p) => ({ slug: p.slug, title: p.title, description: p.description, date: p.date, image: p.image }));
}

export function getPost(slug: string): Post | null {
  return all.find((p) => p.slug === slug) ?? null;
}

export function formatDate(date: string) {
  return new Date(date).toLocaleDateString("en-NG", { day: "numeric", month: "long", year: "numeric" });
}
