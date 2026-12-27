import type { MetadataRoute } from "next";
import { caseStudies, getCaseStudyPath } from "@/lib/case-studies";

import {
  getPublishedArticles,
  getArticlePath,
} from "@/lib/insights";

const siteUrl =
  "https://www.indovatetechnologies.com";

const staticRoutes = [
  "/",
  "/about",
  "/contact",
  "/portfolio",
  "/services",
  "/services/custom-software-development",
  "/services/backend-development",
  "/services/ai-development",
  "/services/rag-development",
  "/services/ai-agent-development",
  "/services/ai-integration",
  "/services/web-saas-development",
  "/services/saas-product-development",
  "/services/enterprise-solutions",
  "/services/custom-erp-development",
  "/services/business-automation",
  "/services/workflow-automation",
  "/services/cloud-devops",
  "/services/ai-document-assistant",
  "/services/api-crm-integrations"
];

export default function sitemap(): MetadataRoute.Sitemap {
  const articles = getPublishedArticles();

  const routes = [
    ...staticRoutes,
    ...caseStudies.map(study => getCaseStudyPath(study.slug)),
    ...(articles.length > 0 ? ["/blog"] : []),
    ...articles.map(article =>
      getArticlePath(article.slug)
    ),
  ];

  return [...new Set(routes)].map(route => ({
    url: siteUrl + route,
  }));
}
