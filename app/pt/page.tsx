import type { Metadata } from "next";
import HomePage from "../../components/HomePage";

const title = "Thiago Muniz — Engenheiro de Software Java · Engenheiro de Automação de QA";
const description =
  "Engenheiro de software Java e engenheiro de automação de QA com 12 anos construindo e testando sistemas empresariais em bancos, energia, telecomunicações e governo. Selenium, JUnit, TestNG, REST-assured, CI/CD com Jenkins. Orlando, FL — aberto a vagas de automação de QA e engenharia Java, presencial ou remoto.";

export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical: "/pt",
    languages: { en: "/", "pt-BR": "/pt", "x-default": "/" },
  },
  openGraph: {
    type: "website",
    url: "https://www.thiagomuniz.dev/pt",
    siteName: "Thiago Muniz",
    title,
    description,
    locale: "pt_BR",
  },
  twitter: { card: "summary_large_image", title, description },
};

export default function HomePt() {
  return <HomePage lang="pt" />;
}
