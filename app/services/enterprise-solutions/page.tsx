import ServicePage, {
  createServiceMetadata,
  type ServicePageData,
} from "../ServicePage";

const service: ServicePageData = {
  slug: "enterprise-solutions",

  name: "ERP & Enterprise Solutions",

  seoTitle: "Enterprise Software Development Services",

  seoDescription: "Custom enterprise software development for CRM, financial applications, asset management, business reporting and connected operational systems.",

  headline: "Enterprise software development for connected business operations.",

  introduction: "Indovate Technologies provides enterprise software development services for businesses worldwide. We develop business-specific applications that connect departments, manage operational information and integrate existing systems. Our capabilities include CRM software, financial applications, property management, reporting platforms and dedicated ERP engineering.",

  offerings: [
    {
      "title": "Custom CRM development",
      "description": "Build customer relationship management applications for customer records, sales activities and business interactions."
    },
    {
      "title": "Financial management applications",
      "description": "Develop business-specific software for financial records, invoicing workflows, expense management and reporting."
    },
    {
      "title": "Property and asset management software",
      "description": "Develop applications that organize property information, asset records, agreements and operational activities."
    },
    {
      "title": "Enterprise reporting and dashboards",
      "description": "Connect operational and financial information to reporting interfaces designed for authorized business users."
    },
    {
      "title": "Enterprise application modernization",
      "description": "Improve existing business applications through updated interfaces, maintainable architecture and better system integrations."
    },
    {
      "title": "Enterprise system integration",
      "description": "Connect business applications, third-party APIs and databases through structured and authenticated integrations."
    },
    {
      "title": "Custom ERP solutions",
      "description": "Explore dedicated ERP development for integrated departmental workflows, procurement, inventory and centralized resource planning."
    }
  ],

  useCases: [
    {
      "title": "Customer relationship management",
      "description": "Centralize customer information and business interactions within a dedicated enterprise application."
    },
    {
      "title": "Property and asset administration",
      "description": "Manage property records, asset information and associated business activities using connected software."
    },
    {
      "title": "Enterprise reporting",
      "description": "Consolidate business information into reporting interfaces that support operational review."
    },
    {
      "title": "Business application modernization",
      "description": "Improve disconnected or outdated enterprise software while preserving required business functionality."
    }
  ],

  technologies: [
    "Python",
    "Django",
    "Django REST Framework",
    "FastAPI",
    "React",
    "Angular",
    "TypeScript",
    "PostgreSQL",
    "Redis",
    "Celery",
    "REST APIs",
    "Docker",
    "Git",
    "CI/CD",
  ],

  relatedServices: [
    {
      name: "Custom ERP Development Services",
      href: "/services/custom-erp-development",
    },
    {
      name: "Custom Software Development",
      href: "/services/custom-software-development",
    },
    {
      name: "Business Process Automation",
      href: "/services/business-automation",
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

  ctaTitle: "Looking for an enterprise software development partner?",

  ctaDescription: "Tell us about your existing applications, departmental requirements, business information and operational challenges. Our engineering team can help evaluate a suitable enterprise software architecture and implementation approach.",
};

export const metadata = createServiceMetadata(service);

export default function EnterpriseSolutionsPage() {
  return <ServicePage service={service} />;
}
