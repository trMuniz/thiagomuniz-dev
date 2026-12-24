import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BlogPost } from "../../../../components/Blog";
import { getPost, posts } from "../../../../components/posts";

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const post = getPost(params.slug);
  if (!post) return {};
  const title = `${post.pt.title} — Thiago Muniz`;
  const description = post.pt.description;
  return {
    title,
    description,
    keywords: post.tags,
    alternates: {
      canonical: `/pt/blog/${post.slug}`,
      languages: {
        en: `/blog/${post.slug}`,
        "pt-BR": `/pt/blog/${post.slug}`,
        "x-default": `/blog/${post.slug}`,
      },
    },
    openGraph: {
      type: "article",
      url: `https://www.thiagomuniz.dev/pt/blog/${post.slug}`,
      siteName: "Thiago Muniz",
      title,
      description,
      locale: "pt_BR",
      publishedTime: post.date,
      authors: ["Thiago Muniz"],
      tags: post.tags,
    },
    twitter: { card: "summary_large_image", title, description },
  };
}

export default function PostPt({ params }: { params: { slug: string } }) {
  const post = getPost(params.slug);
  if (!post) notFound();
  return <BlogPost lang="pt" post={post} />;
}
