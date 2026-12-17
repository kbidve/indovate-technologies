import { caseStudies, getCaseStudyPath } from "@/lib/case-studies";

const siteUrl = "https://www.indovatetechnologies.com";

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "@id": `${siteUrl}/portfolio#breadcrumb`,

  itemListElement: [
    {
      "@type": "ListItem",
      position: 1,
      name: "Home",
      item: `${siteUrl}/`,
    },
    {
      "@type": "ListItem",
      position: 2,
      name: "Our Work",
      item: `${siteUrl}/portfolio`,
    },
  ],
};

const caseStudyList = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  "@id": `${siteUrl}/portfolio#case-studies`,
  name: "Engineering case studies",
  itemListElement: caseStudies.map((study, index) => ({
    "@type": "ListItem",
    position: index + 1,
    name: study.name,
    url: siteUrl + getCaseStudyPath(study.slug),
  })),
};

export default function PortfolioStructuredData() {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(
          [breadcrumbSchema, caseStudyList]
        ).replace(/</g, "\\u003c"),
      }}
    />
  );
}
