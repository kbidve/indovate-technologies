import ServicePage, {
  createServiceMetadata,
  type ServicePageData,
} from "../ServicePage";

const service: ServicePageData = {
  slug: "web-saas-development",

  name: "Web Application & SaaS Development",

  seoTitle: "Web Application Development Services",

  seoDescription: "Custom web application development services for businesses worldwide. Build customer portals, dashboards, business applications and connected web platforms.",

  headline: "Custom web application development for businesses.",

  introduction: "Indovate Technologies develops web applications for startups, growing businesses and enterprises worldwide. We build customer portals, internal business applications, dashboards and connected software platforms using modern frontend and backend technologies. For subscription-based products, our dedicated SaaS engineering services cover product architecture and commercial requirements.",

  offerings: [
    {
      "title": "Custom web application development",
      "description": "Develop responsive, database-driven web applications around your business requirements using maintainable frontend and backend architecture."
    },
    {
      "title": "Customer self-service portals",
      "description": "Build customer portals for account management, document access, service requests and communication with your business."
    },
    {
      "title": "Internal business dashboards",
      "description": "Develop administrative interfaces, operational dashboards and reporting applications connected to relevant business data."
    },
    {
      "title": "Frontend modernization",
      "description": "Improve existing application interfaces using React, Angular and Next.js, with responsive layouts and maintainable components."
    },
    {
      "title": "Web application integrations",
      "description": "Connect web applications with authenticated APIs, business systems, databases and supported third-party services."
    },
    {
      "title": "SaaS product engineering",
      "description": "Explore dedicated SaaS development for subscription products, multi-tenant architecture and product launch requirements."
    }
  ],

  useCases: [
    {
      "title": "Customer service portals",
      "description": "Enable customers to access information, manage accounts and submit requests through a centralized application."
    },
    {
      "title": "Internal administration platforms",
      "description": "Provide authorized employees with interfaces for managing business records, requests and operational activities."
    },
    {
      "title": "Business reporting dashboards",
      "description": "Present relevant business information and operational metrics through connected web interfaces."
    },
    {
      "title": "Legacy web application modernization",
      "description": "Improve outdated web interfaces, application integrations and frontend maintainability."
    }
  ],

  technologies: [
    "React",
    "Next.js",
    "Angular",
    "TypeScript",
    "JavaScript",
    "HTML & CSS",
    "Python",
    "Django",
    "FastAPI",
    "PostgreSQL",
    "Redis",
    "REST APIs",
    "Docker",
    "CI/CD",
  ],

  relatedServices: [
    {
      name: "SaaS Product Development Services",
      href: "/services/saas-product-development",
    },
    {
      name: "Custom Software Development",
      href: "/services/custom-software-development",
    },
    {
      name: "AI & Generative AI Development",
      href: "/services/ai-development",
    },
    {
      name: "Cloud & DevOps",
      href: "/services/cloud-devops",
    },
    {
      name: "View all services",
      href: "/services",
    },
  ],

  ctaTitle: "Ready to build your business web application?",

  ctaDescription: "Tell us about your target users, business workflows, existing applications and required integrations. Our engineering team can help define your web application architecture and development scope.",
};

export const metadata = createServiceMetadata(service);

export default function WebSaaSDevelopmentPage() {
  return <ServicePage service={service} />;
}
