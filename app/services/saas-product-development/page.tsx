import ServicePage, {
  createServiceMetadata,
  type ServicePageData,
} from "../ServicePage";

const service: ServicePageData = {
  "slug": "saas-product-development",
  "name": "SaaS Product Development Services",
  "seoTitle": "SaaS Product Development Services",
  "seoDescription": "Build custom SaaS products with MVP development, multi-tenant architecture, subscription billing and scalable backend systems. Discuss your product idea.",
  "headline": "SaaS product development services for growing businesses.",
  "introduction": "Indovate Technologies helps startups and established businesses develop subscription-based software products. Our SaaS product development services cover MVP planning, multi-tenant architecture, customer onboarding, subscription integrations and backend engineering. We build products around your business model, user requirements and long-term development roadmap.",
  "offerings": [
    {
      "title": "SaaS MVP development",
      "description": "Define essential product capabilities, customer journeys and technical requirements to develop an initial product that supports business validation and user feedback."
    },
    {
      "title": "Multi-tenant SaaS architecture",
      "description": "Design tenant-aware applications with appropriate data isolation, organization-specific configurations, role-based permissions and secure access to customer resources."
    },
    {
      "title": "Subscription and billing integration",
      "description": "Integrate subscription plans, payment providers, feature entitlements and billing lifecycle workflows based on your product's commercial requirements."
    },
    {
      "title": "Customer onboarding and administration",
      "description": "Develop account registration, organization management, user invitations, administrative dashboards and customer onboarding workflows."
    },
    {
      "title": "SaaS backend and API engineering",
      "description": "Build maintainable backend services, database architecture, REST APIs, background processing and third-party integrations that support product growth."
    },
    {
      "title": "SaaS product modernization and scaling",
      "description": "Review existing product architecture, performance bottlenecks, database design and deployment workflows to identify suitable improvements for growing workloads."
    }
  ],
  "useCases": [
    {
      "title": "Launching a B2B SaaS product",
      "description": "Develop a subscription-based business application with organization management, customer accounts and product-specific workflows."
    },
    {
      "title": "Transforming internal software into SaaS",
      "description": "Evaluate existing business software and introduce tenant isolation, configurable permissions, subscription management and customer-facing capabilities."
    },
    {
      "title": "AI-powered SaaS platforms",
      "description": "Integrate intelligent assistants, document retrieval and AI-powered features into subscription-based applications with appropriate tenant permissions."
    },
    {
      "title": "Scaling an existing SaaS product",
      "description": "Improve backend performance, background processing, database efficiency and deployment architecture as product usage and customer requirements evolve."
    }
  ],
  "technologies": [
    "Python",
    "Django",
    "Django REST Framework",
    "FastAPI",
    "React",
    "Next.js",
    "Angular",
    "TypeScript",
    "PostgreSQL",
    "Redis",
    "Celery",
    "REST APIs",
    "Docker",
    "AWS",
    "Microsoft Azure",
    "CI/CD"
  ],
  "relatedServices": [
    {
      "name": "Web Application & SaaS Development",
      "href": "/services/web-saas-development"
    },
    {
      "name": "Custom Software Development",
      "href": "/services/custom-software-development"
    },
    {
      "name": "Enterprise AI Integration Services",
      "href": "/services/ai-integration"
    },
    {
      "name": "AI Agent Development Services",
      "href": "/services/ai-agent-development"
    },
    {
      "name": "Cloud & DevOps Services",
      "href": "/services/cloud-devops"
    }
  ],
  "ctaTitle": "Looking for a SaaS product development partner?",
  "ctaDescription": "Tell us about your product idea, target customers, subscription model, essential features and expected launch timeline. Our engineering team can help define your product architecture, MVP scope and development roadmap."
};

export const metadata = createServiceMetadata(service);

export default function SaaSProductDevelopmentPage() {
  return <ServicePage service={service} />;
}
