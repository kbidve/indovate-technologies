import ServicePage, {
  createServiceMetadata,
  type ServicePageData,
} from "../ServicePage";

const service: ServicePageData = {
  slug: "business-automation",

  name: "Business Process Automation",

  seoTitle: "Business Process Automation & AI Services",

  seoDescription: "Business process automation services to reduce repetitive work, connect business systems and improve operational efficiency using rules and AI where appropriate.",

  headline: "Business process automation services for operational efficiency.",

  introduction: "Indovate Technologies helps businesses worldwide identify and automate repetitive operational processes. We evaluate manual work, disconnected applications and inefficient information exchange to develop practical automation solutions. Our approach combines business rules, software integrations and AI automation where appropriate, with dedicated workflow engineering for complex multi-step processes.",

  offerings: [
    {
      "title": "Business process assessment",
      "description": "Identify repetitive work, manual information exchange and operational bottlenecks that may benefit from automation."
    },
    {
      "title": "Rule-based business automation",
      "description": "Automate predictable business activities using defined rules, application events and structured data processing."
    },
    {
      "title": "AI automation solutions",
      "description": "Apply AI capabilities to appropriate business processes involving documents, contextual information and language understanding."
    },
    {
      "title": "Business system connectivity",
      "description": "Connect existing ERP, CRM and business applications to reduce repeated manual data entry."
    },
    {
      "title": "Operational reporting automation",
      "description": "Automate the collection and preparation of recurring business information for operational review."
    },
    {
      "title": "Custom workflow engineering",
      "description": "Explore dedicated workflow automation services for multi-step processes, approvals, orchestration and exception handling."
    }
  ],

  useCases: [
    {
      "title": "Reducing repeated data entry",
      "description": "Connect business applications to minimize unnecessary manual transfer of operational information."
    },
    {
      "title": "Improving departmental efficiency",
      "description": "Identify repetitive departmental activities and introduce suitable automation to support business teams."
    },
    {
      "title": "Recurring operational reporting",
      "description": "Reduce manual report preparation by collecting information from approved business data sources."
    },
    {
      "title": "Connecting disconnected applications",
      "description": "Improve information exchange between existing business systems through maintainable integrations."
    }
  ],

  technologies: [
    "Python",
    "FastAPI",
    "Django",
    "Celery",
    "Redis",
    "LangChain",
    "LangGraph",
    "REST APIs",
    "Webhooks",
    "Task queues",
    "PostgreSQL",
    "Docker",
  ],

  relatedServices: [
    {
      name: "AI Workflow Automation Services",
      href: "/services/workflow-automation",
    },
    {
      name: "AI & Generative AI Development",
      href: "/services/ai-development",
    },
    {
      name: "ERP & Enterprise Solutions",
      href: "/services/enterprise-solutions",
    },
    {
      name: "Custom Software Development",
      href: "/services/custom-software-development",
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

  ctaTitle: "Ready to improve your business processes?",

  ctaDescription: "Tell us which manual activities consume your team's time, which business systems you use and what operational improvements you need. Our engineering team can help identify suitable automation opportunities and implementation priorities.",
};

export const metadata = createServiceMetadata(service);

export default function BusinessAutomationPage() {
  return <ServicePage service={service} />;
}
