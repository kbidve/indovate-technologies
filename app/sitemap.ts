import type { MetadataRoute } from "next";
import { caseStudies, getCaseStudyPath } from "@/lib/case-studies";

import {
  getPublishedArticles,
  getArticlePath,
} from "@/lib/insights";

const siteUrl =
  "https://www.indovatetechnologies.com";

/**
 * Date each page's content last changed meaningfully (YYYY-MM-DD).
 * Update the date when you change a page's text, title or description.
 * Do not use the build time: if every URL changes on every deploy,
 * search engines learn to ignore <lastmod>.
 */
const staticRoutes: Record<string, string> = {
  "/": "2026-12-30",
  "/about": "2026-12-30",
  "/contact": "2026-12-30",
  "/portfolio": "2026-12-18",
  "/services": "2026-12-18",
  "/services/custom-software-development": "2026-12-30",
  "/services/backend-development": "2026-12-30",
  "/services/ai-development": "2026-12-30",
  "/services/rag-development": "2026-12-30",
  "/services/ai-agent-development": "2026-12-16",
  "/services/ai-integration": "2026-12-30",
  "/services/web-saas-development": "2026-12-16",
  "/services/saas-product-development": "2026-12-16",
  "/services/enterprise-solutions": "2026-12-30",
  "/services/custom-erp-development": "2026-12-30",
  "/services/business-automation": "2026-12-30",
  "/services/workflow-automation": "2026-12-30",
  "/services/cloud-devops": "2026-11-27",
  "/services/ai-document-assistant": "2026-12-30",
  "/services/api-crm-integrations": "2026-12-30",
  "/services/white-label-development": "2026-12-30",
  "/services/computer-vision": "2026-12-30",
};

// Case study pages, keyed by slug. Falls back to the default below.
const caseStudyLastModified: Record<string, string> = {};
const caseStudyDefaultLastModified = "2026-12-30";

export default function sitemap(): MetadataRoute.Sitemap {
  const articles = getPublishedArticles();

  const articleDates = articles.map(
    article => article.updatedAt ?? article.publishedAt
  );

  const entries: { route: string; lastModified: string }[] = [
    ...Object.entries(staticRoutes).map(
      ([route, lastModified]) => ({ route, lastModified })
    ),

    ...caseStudies.map(study => ({
      route: getCaseStudyPath(study.slug),
      lastModified:
        caseStudyLastModified[study.slug] ??
        caseStudyDefaultLastModified,
    })),

    ...(articles.length > 0
      ? [{
          route: "/blog",
          lastModified: articleDates.reduce(
            (latest, date) => (date > latest ? date : latest)
          ),
        }]
      : []),

    ...articles.map((article, index) => ({
      route: getArticlePath(article.slug),
      lastModified: articleDates[index],
    })),
  ];

  // Keep the first entry for any route listed twice.
  const unique = new Map<string, string>();

  for (const { route, lastModified } of entries) {
    if (!unique.has(route)) unique.set(route, lastModified);
  }

  return [...unique].map(([route, lastModified]) => ({
    url: siteUrl + route,
    lastModified,
  }));
}
