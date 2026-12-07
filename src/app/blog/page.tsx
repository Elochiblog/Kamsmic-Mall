import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { formatDate, getAllPosts } from "@/lib/blog";

export const metadata: Metadata = {
  title: "Blog and news",
  description: "News from Kamsmic Shopping Mall and practical guides for traders looking for a shop in Onitsha.",
  alternates: { canonical: "/blog" },
};

export default function BlogIndex() {
  const posts = getAllPosts();

  return (
    <div className="mx-auto max-w-6xl px-5 py-16 md:py-24">
      <h1 className="text-5xl md:text-6xl">Blog and news</h1>
      <p className="mt-4 max-w-xl text-lg text-cocoa/80">
        Updates from the mall and guides for traders choosing a shop in Onitsha.
      </p>

      {posts.length === 0 ? (
        <p className="mt-12 text-cocoa/70">The first posts are on their way.</p>
      ) : (
        <ul className="mt-12 grid gap-x-8 gap-y-14 md:grid-cols-2">
          {posts.map((p) => (
            <li key={p.slug}>
              <Link href={`/blog/${p.slug}`} className="group block">
                {p.image && (
                  <div className="relative aspect-[16/9] overflow-hidden rounded-sm bg-concrete">
                    <Image src={p.image} alt="" fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
                  </div>
                )}
                <p className="mt-4 text-sm text-cocoa/60">{formatDate(p.date)}</p>
                <h2 className="mt-1 text-2xl group-hover:text-brick md:text-3xl">{p.title}</h2>
                <p className="mt-2 text-cocoa/80">{p.description}</p>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
