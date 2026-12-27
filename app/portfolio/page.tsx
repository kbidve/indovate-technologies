import type { Metadata } from "next";
import PortfolioHero from "./PortfolioHero";
import CaseStudyGallery from "./CaseStudyGallery";
import BelsioShowcase from "./BelsioShowcase";
import AICompanionShowcase from "./AICompanionShowcase";
import EngineeringWork from "./EngineeringWork";
import PortfolioCTA from "./PortfolioCTA";
import PortfolioStructuredData from "./PortfolioStructuredData";

const description = "Explore Indovate’s engineering portfolio and case studies across real estate ERP, enterprise RAG, AI agents and specialist healthcare software.";

export const metadata: Metadata = {
  title: {
    absolute:
      "Software & AI Engineering Portfolio | Indovate Technologies",
  },

  description,

  alternates: {
    canonical: "/portfolio",
  },

  openGraph: {
    title:
      "Software & AI Engineering Portfolio | Indovate Technologies",

    description,

    url: "/portfolio",
    siteName: "Indovate Technologies",
    type: "website",
    locale: "en_IN",

    images: [
      {
        url: "/Images/og-indovate.png",
        width: 1200,
        height: 630,
        alt: "Indovate Technologies",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title:
      "Software & AI Engineering Portfolio | Indovate Technologies",

    description,

    images: ["/Images/og-indovate.png"],
  },
};

export default function PortfolioPage() {
  return (
    <>
      <PortfolioStructuredData />
      <PortfolioHero />
      <CaseStudyGallery />
      <BelsioShowcase />
      <AICompanionShowcase />

      <EngineeringWork />
      <PortfolioCTA />
    </>
  );
}
