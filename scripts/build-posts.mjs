// Turns the Markdown files in /content/blog into data the site can import.
// Runs automatically before `npm run dev` and `npm run build`.
import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { marked } from "marked";

const dir = path.join(process.cwd(), "content", "blog");
const out = path.join(process.cwd(), "src", "content", "posts.generated.json");

const posts = (fs.existsSync(dir) ? fs.readdirSync(dir) : [])
  .filter((f) => f.endsWith(".md"))
  .map((f) => {
    const { data, content } = matter(fs.readFileSync(path.join(dir, f), "utf8"));
    for (const key of ["title", "description", "date"]) {
      if (!data[key]) throw new Error(`content/blog/${f} is missing "${key}" in its header`);
    }
    return {
      slug: f.replace(/\.md$/, ""),
      title: String(data.title),
      description: String(data.description),
      date: String(data.date),
      image: data.image ? String(data.image) : undefined,
      draft: Boolean(data.draft),
      html: marked.parse(content, { async: false }),
    };
  })
  .filter((p) => !p.draft)
  .sort((a, b) => (a.date < b.date ? 1 : -1));

fs.writeFileSync(out, JSON.stringify(posts, null, 2));
console.log(`Blog: ${posts.length} post(s) written to src/content/posts.generated.json`);
