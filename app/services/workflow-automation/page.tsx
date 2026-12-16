import ServicePage, {
  createServiceMetadata,
  type ServicePageData,
} from "../ServicePage";

const service: ServicePageData = {
  "slug": "workflow-automation",
  "name": "AI Workflow Automation Services",
  "seoTitle": "AI Workflow Automation Services",
  "seoDescription": "Build AI-powered workflows for document processing, business approvals, application integrations and repetitive operational tasks. Discuss your project.",
  "headline": "AI workflow automation services for business operations.",
  "introduction": "Indovate Technologies develops custom workflow automation solutions that connect business applications, enterprise data and operational processes. We combine rule-based automation, AI capabilities and application integrations to help organizations reduce repetitive manual work while maintaining appropriate validation, visibility and human oversight.",
  "offerings": [
    {
      "title": "Custom business workflow automation",
      "description": "Develop structured workflows that connect business tasks, application events, approval requirements and operational processes."
    },
    {
      "title": "AI-powered document processing",
      "description": "Build workflows for supported document ingestion, information extraction, classification, summarization and structured data processing with appropriate validation."
    },
    {
      "title": "Approval and review automation",
      "description": "Implement multi-step approval workflows with role-based permissions, review checkpoints, notifications and escalation mechanisms."
    },
    {
      "title": "Application and API workflow integration",
      "description": "Connect business applications, databases and third-party services through authenticated APIs, event-driven processes and structured data exchange."
    },
    {
      "title": "Intelligent workflow orchestration",
      "description": "Develop AI-assisted workflows with conditional execution, state management, approved tool integrations and human intervention where required."
    },
    {
      "title": "Workflow monitoring and exception handling",
      "description": "Implement execution logs, status tracking, retry mechanisms, failure handling and operational monitoring to support reliable workflow execution."
    }
  ],
  "useCases": [
    {
      "title": "Document and invoice processing",
      "description": "Automate supported document extraction, classification, validation and routing while retaining human review for uncertain or sensitive records."
    },
    {
      "title": "Internal business approvals",
      "description": "Connect approval requests, user permissions, notifications and review processes through structured application workflows."
    },
    {
      "title": "RFP and proposal automation",
      "description": "Coordinate knowledge retrieval, document analysis, draft preparation and review activities to assist business proposal teams."
    },
    {
      "title": "Data synchronization and operational reporting",
      "description": "Connect business systems through scheduled or event-driven workflows that synchronize approved data and prepare recurring operational reports."
    }
  ],
  "technologies": [
    "Python",
    "FastAPI",
    "Django",
    "LangChain",
    "LangGraph",
    "Azure OpenAI",
    "REST APIs",
    "Webhooks",
    "Celery",
    "Redis",
    "PostgreSQL",
    "Docker",
    "CI/CD"
  ],
  "relatedServices": [
    {
      "name": "AI & Business Process Automation",
      "href": "/services/business-automation"
    },
    {
      "name": "AI Agent Development Services",
      "href": "/services/ai-agent-development"
    },
    {
      "name": "Enterprise RAG Development Services",
      "href": "/services/rag-development"
    },
    {
      "name": "Enterprise AI Integration Services",
      "href": "/services/ai-integration"
    },
    {
      "name": "Backend Development Services",
      "href": "/services/backend-development"
    }
  ],
  "ctaTitle": "Looking to automate your business workflows?",
  "ctaDescription": "Tell us about your repetitive tasks, existing applications, document sources, approval requirements and operational challenges. Our engineering team can help evaluate suitable automation opportunities and define your implementation scope."
};

export const metadata = createServiceMetadata(service);

export default function WorkflowAutomationPage() {
  return <ServicePage service={service} />;
}
