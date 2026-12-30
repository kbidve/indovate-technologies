import type { Metadata } from "next";

import { withBrand } from "@/lib/seo";

import HomeHero from "@/components/home/HomeHero";
import WhatWeBuild from "@/components/home/WhatWeBuild";
import TrustedClients from "@/components/home/TrustedClients";
import AICapabilityMap from "@/components/home/AICapabilityMap";
import EngineeringStrength from "@/components/home/EngineeringStrength";
import FeaturedWork from "@/components/home/FeaturedWork";
import DeliveryProcess from "@/components/home/DeliveryProcess";
import FinalCTA from "@/components/home/FinalCTA";

const title = withBrand(
  "Custom Software and AI Development Company"
);

const description =
  "Custom software and AI development for growing businesses: web apps, SaaS platforms, AI agents and automation that fit how you work. Discuss your project.";

export const metadata: Metadata = {
  title: { absolute: title },

  description,

  alternates: {
    canonical: "/",
  },

  openGraph: {
    title,
    description,
    url: "/",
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
    title,
    description,
    images: [
      "/Images/og-indovate.png",
    ],
  },
};

export default function HomePage() {
  return (
    <div className="relative overflow-hidden">
      <HomeHero />
      <WhatWeBuild />
      <FeaturedWork />
      <AICapabilityMap />
      <EngineeringStrength />
      <DeliveryProcess />
      <TrustedClients />

      <div className="iv-home-closing-cta">
        <FinalCTA />
      </div>
    </div>
  );
}
