import type { Metadata } from "next";
import ContactHero from "./ContactHero";
import ContactInformation from "./ContactInformation";
import ContactStructuredData from "./ContactStructuredData";
import Contact from "@/components/Contact";
import { DiscoveryCallSection } from "@/components/DiscoveryCall";

const description = "Contact Indovate Technologies to discuss custom software development, enterprise systems, AI integration, SaaS platforms and technology projects.";

export const metadata: Metadata = {
  title: {
    absolute:
      "Contact Us | Software & AI Projects | Indovate Technologies",
  },

  description,

  alternates: {
    canonical: "/contact",
  },

  openGraph: {
    title:
      "Contact Us | Software & AI Projects | Indovate Technologies",

    description,

    url: "/contact",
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
      "Contact Us | Software & AI Projects | Indovate Technologies",

    description,

    images: ["/Images/og-indovate.png"],
  },
};

export default function ContactPage() {
  return (
    <>
      <ContactStructuredData />
      <ContactHero />
      <ContactInformation />

      <DiscoveryCallSection />

      <Contact />
    </>
  );
}
