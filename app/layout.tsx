import { GoogleAnalytics } from "@next/third-parties/google";
import type { Metadata } from "next";
import "./globals.css";

const title = "Thiago Muniz — Java Software Engineer · QA Automation Engineer";
const description =
  "Java software engineer and QA automation engineer with 12 years building and testing enterprise systems in banking, energy, telecom, and government. Selenium, JUnit, TestNG, REST-assured, Jenkins CI/CD. Orlando, FL — open to QA automation and Java engineering roles, on-site or remote.";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.thiagomuniz.dev"),
  title,
  description,
  keywords: [
    "Java Software Engineer", "QA Automation Engineer", "Selenium WebDriver",
    "JUnit", "TestNG", "REST-assured", "Gherkin", "Jenkins", "CI/CD",
    "Spring Boot", "Test Automation", "Orlando",
  ],
  authors: [{ name: "Thiago Muniz", url: "https://www.thiagomuniz.dev" }],
  creator: "Thiago Muniz",
  alternates: {
    canonical: "/",
    languages: { en: "/", "pt-BR": "/pt", "x-default": "/" },
  },
  openGraph: {
    type: "website",
    url: "https://www.thiagomuniz.dev",
    siteName: "Thiago Muniz",
    title,
    description,
    locale: "en_US",
  },
  twitter: { card: "summary_large_image", title, description },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        {children}
        <GoogleAnalytics gaId="G-JB771Q0FDF" />
      </body>
    </html>
  );
}
