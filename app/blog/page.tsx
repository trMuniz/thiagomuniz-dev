import type { Metadata } from "next";
import { BlogList } from "../../components/Blog";

const title = "Blog — Thiago Muniz";
const description =
  "Notes on building and testing software: Selenium/Java automation frameworks, Spring Boot APIs, CI/CD and quality engineering, from 12 years of enterprise delivery.";

export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical: "/blog",
    languages: { en: "/blog", "pt-BR": "/pt/blog", "x-default": "/blog" },
  },
  openGraph: {
    type: "website",
    url: "https://www.thiagomuniz.dev/blog",
    siteName: "Thiago Muniz",
    title,
    description,
    locale: "en_US",
  },
  twitter: { card: "summary_large_image", title, description },
};

export default function BlogEn() {
  return <BlogList lang="en" />;
}
