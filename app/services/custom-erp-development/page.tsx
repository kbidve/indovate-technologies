import ServicePage, {
  createServiceMetadata,
  type ServicePageData,
} from "../ServicePage";

const service: ServicePageData = {
  "slug": "custom-erp-development",
  "name": "Custom ERP Development Services",
  "seoTitle": "Custom ERP Development for Your Operations",
  "seoDescription": "Build custom ERP software for finance, inventory, business operations, reporting and enterprise integrations. Discuss your ERP development requirements.",
  "headline": "Custom ERP software development for your business operations.",
  "introduction": "Indovate Technologies develops custom enterprise resource planning software designed around your organization's operational requirements. Our ERP development services help businesses connect departmental workflows, centralize business data, manage user permissions and integrate existing applications through maintainable software architecture.",
  "offerings": [
    {
      "title": "Custom ERP system development",
      "description": "Develop business-specific ERP applications with configurable modules, centralized data management and workflows aligned with your operational requirements."
    },
    {
      "title": "Finance and accounting modules",
      "description": "Build financial workflows for invoicing, expense management, payment records and operational reporting based on your business and accounting requirements."
    },
    {
      "title": "Inventory and procurement management",
      "description": "Develop inventory tracking, purchase workflows, supplier management and stock reporting capabilities suited to your organization's operations."
    },
    {
      "title": "Business process and approval workflows",
      "description": "Connect departmental activities through structured workflows, role-based permissions, approval mechanisms and operational records."
    },
    {
      "title": "ERP integration and data migration",
      "description": "Plan integrations with existing business applications, databases and third-party APIs, including data mapping, migration and validation requirements."
    },
    {
      "title": "ERP modernization and reporting",
      "description": "Improve existing ERP applications through updated interfaces, backend architecture, reporting dashboards and maintainable system integrations."
    }
  ],
  "useCases": [
    {
      "title": "Property and asset management",
      "description": "Connect property records, operational activities, financial workflows and management reporting within a centralized business application."
    },
    {
      "title": "Inventory-based businesses",
      "description": "Centralize product records, stock movements, procurement activities and inventory reporting to improve operational visibility."
    },
    {
      "title": "Multi-department business operations",
      "description": "Connect finance, administration, sales and operational teams through shared data structures, permissions and business workflows."
    },
    {
      "title": "Replacing disconnected business applications",
      "description": "Evaluate spreadsheet-based processes and disconnected software tools to develop an integrated ERP solution aligned with organizational requirements."
    }
  ],
  "technologies": [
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
    "Role-Based Access Control",
    "Docker",
    "Microsoft Azure",
    "CI/CD"
  ],
  "relatedServices": [
    {
      "name": "Enterprise Software Solutions",
      "href": "/services/enterprise-solutions"
    },
    {
      "name": "Custom Software Development",
      "href": "/services/custom-software-development"
    },
    {
      "name": "AI & Business Process Automation",
      "href": "/services/business-automation"
    },
    {
      "name": "Enterprise AI Integration Services",
      "href": "/services/ai-integration"
    },
    {
      "name": "Cloud & DevOps Services",
      "href": "/services/cloud-devops"
    }
  ],
  "ctaTitle": "Looking for a custom ERP development partner?",
  "ctaDescription": "Tell us about your existing software, business processes, required ERP modules, reporting needs and integration requirements. Our engineering team can help evaluate your project scope and suitable ERP architecture."
};

export const metadata = createServiceMetadata(service);

export default function CustomERPDevelopmentPage() {
  return <ServicePage service={service} />;
}
