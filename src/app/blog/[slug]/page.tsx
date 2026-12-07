import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { formatDate, getAllPosts, getPost } from "@/lib/blog";
import { site, whatsappLink } from "@/content/site";
import { WhatsAppIcon } from "@/components/Icons";

export const dynamicParams = false;

export function generateStaticParams() {
  return getAllPosts().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.description,
    alternates: { canonical: `/blog/${slug}` },
    openGraph: {
      type: "article",
      title: post.title,
      description: post.description,
      publishedTime: post.date,
      images: post.image ? [{ url: post.image }] : undefined,
    },
  };
}

export default async function BlogPost({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.description,
    datePublished: post.date,
    image: post.image ? `${site.url}${post.image}` : undefined,
    publisher: { "@type": "Organization", name: site.name },
    mainEntityOfPage: `${site.url}/blog/${slug}`,
  };

  return (
    <article className="mx-auto max-w-3xl px-5 py-16 md:py-24">
      <Link href="/blog" className="text-sm font-semibold text-brick hover:underline">
        All posts
      </Link>
      <p className="mt-8 text-sm text-cocoa/60">{formatDate(post.date)}</p>
      <h1 className="mt-2 text-4xl md:text-5xl">{post.title}</h1>
      <p className="mt-5 text-xl leading-relaxed text-cocoa/80">{post.description}</p>

      {post.image && (
        <div className="relative mt-10 aspect-[16/9] overflow-hidden rounded-sm bg-concrete">
          <Image src={post.image} alt="" fill priority sizes="(min-width: 768px) 768px, 100vw" className="object-cover" />
        </div>
      )}

      <div className="prose-kamsmic mt-10" dangerouslySetInnerHTML={{ __html: post.html }} />

      <aside className="mt-14 rounded-md bg-cocoa p-7 text-white">
        <p className="font-display text-2xl font-extrabold tracking-tight md:text-3xl">Looking for a shop?</p>
        <p className="mt-2 text-white/80">Ask the Kamsmic leasing team about sizes, prices and inspection days.</p>
        <a
          href={whatsappLink(`Hello, I read "${post.title}" and I'd like to ask about a shop.`)}
          className="mt-5 inline-flex items-center gap-2 rounded-full bg-gold px-5 py-3 font-semibold text-cocoa"
        >
          <WhatsAppIcon />
          Chat on WhatsApp
        </a>
      </aside>

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </article>
  );
}
