import type { MetadataRoute } from "next";
import { posts } from "../components/posts";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://www.thiagomuniz.dev";
  return [
    { url: base, changeFrequency: "monthly", priority: 1 },
    { url: `${base}/pt`, changeFrequency: "monthly", priority: 0.9 },
    { url: `${base}/blog`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/pt/blog`, changeFrequency: "monthly", priority: 0.7 },
    ...posts.flatMap((post) => [
      {
        url: `${base}/blog/${post.slug}`,
        lastModified: post.date,
        changeFrequency: "yearly" as const,
        priority: 0.7,
      },
      {
        url: `${base}/pt/blog/${post.slug}`,
        lastModified: post.date,
        changeFrequency: "yearly" as const,
        priority: 0.6,
      },
    ]),
  ];
}
