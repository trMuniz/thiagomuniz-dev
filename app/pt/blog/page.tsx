import type { Metadata } from "next";
import { BlogList } from "../../../components/Blog";

const title = "Blog — Thiago Muniz";
const description =
  "Notas sobre construir e testar software: frameworks de automação Selenium/Java, APIs Spring Boot, CI/CD e engenharia de qualidade, de 12 anos de entrega empresarial.";

export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical: "/pt/blog",
    languages: { en: "/blog", "pt-BR": "/pt/blog", "x-default": "/blog" },
  },
  openGraph: {
    type: "website",
    url: "https://www.thiagomuniz.dev/pt/blog",
    siteName: "Thiago Muniz",
    title,
    description,
    locale: "pt_BR",
  },
  twitter: { card: "summary_large_image", title, description },
};

export default function BlogPt() {
  return <BlogList lang="pt" />;
}
