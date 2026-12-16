import ServicePage, {
  createServiceMetadata,
  type ServicePageData,
} from "../ServicePage";

const service: ServicePageData = {
  "slug": "backend-development",
  "name": "Backend Development Services",
  "seoTitle": "Backend Development Services & API Engineering",
  "seoDescription": "Custom backend development services using Python, Django and FastAPI. Build REST APIs, database systems, integrations and maintainable backend architecture.",
  "headline": "Backend development services for reliable business applications.",
  "introduction": "Indovate Technologies provides backend development services for businesses building new applications or improving existing software. Our engineering capabilities cover Python backend development, REST APIs, database architecture, background processing, application integrations and performance optimization. We design backend systems around your business requirements, security needs and expected workloads.",
  "offerings": [
    {
      "title": "Custom Python backend development",
      "description": "Develop maintainable server-side applications using Python, Django and FastAPI, with structured business logic, application services and suitable architecture."
    },
    {
      "title": "REST API development and integration",
      "description": "Build documented REST APIs with request validation, authentication, authorization, structured responses and reliable integration with frontend applications and external services."
    },
    {
      "title": "Database architecture and optimization",
      "description": "Design relational database schemas, data models, indexing strategies and efficient queries based on application requirements and expected workloads."
    },
    {
      "title": "Background processing and asynchronous workflows",
      "description": "Implement background tasks, message queues, scheduled operations and asynchronous processing using suitable technologies such as Celery and Redis."
    },
    {
      "title": "Backend security and access controls",
      "description": "Implement authentication, role-based permissions, input validation, secure configuration and appropriate application-level data access controls."
    },
    {
      "title": "Backend modernization and performance optimization",
      "description": "Evaluate existing backend architecture, API performance, database queries and processing bottlenecks to identify maintainability and performance improvements."
    }
  ],
  "useCases": [
    {
      "title": "SaaS platform backend engineering",
      "description": "Develop backend services for multi-tenant applications, subscription workflows, customer management and product-specific business logic."
    },
    {
      "title": "Enterprise application integrations",
      "description": "Connect existing business applications, databases and third-party services through authenticated APIs and structured data exchange workflows."
    },
    {
      "title": "AI application backend infrastructure",
      "description": "Develop backend services supporting AI model integrations, document processing, retrieval systems and intelligent application workflows."
    },
    {
      "title": "Modernizing existing backend systems",
      "description": "Improve legacy application architecture, inefficient APIs, database performance and background processing without unnecessarily rebuilding the entire application."
    }
  ],
  "technologies": [
    "Python",
    "Django",
    "Django REST Framework",
    "FastAPI",
    "REST APIs",
    "OpenAPI",
    "PostgreSQL",
    "Redis",
    "Celery",
    "SQL",
    "Docker",
    "Git",
    "CI/CD",
    "AWS",
    "Microsoft Azure"
  ],
  "relatedServices": [
    {
      "name": "Custom Software Development",
      "href": "/services/custom-software-development"
    },
    {
      "name": "SaaS Product Development Services",
      "href": "/services/saas-product-development"
    },
    {
      "name": "Enterprise AI Integration Services",
      "href": "/services/ai-integration"
    },
    {
      "name": "Custom ERP Development Services",
      "href": "/services/custom-erp-development"
    },
    {
      "name": "Cloud & DevOps Services",
      "href": "/services/cloud-devops"
    }
  ],
  "ctaTitle": "Looking for a backend development partner?",
  "ctaDescription": "Tell us about your application, existing architecture, API requirements, data sources and expected workloads. Our engineering team can help evaluate your technical requirements and define a suitable backend development scope."
};

export const metadata = createServiceMetadata(service);

export default function BackendDevelopmentPage() {
  return <ServicePage service={service} />;
}
