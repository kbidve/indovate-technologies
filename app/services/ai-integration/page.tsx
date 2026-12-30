import ServicePage, {
  createServiceMetadata,
  type ServicePageData,
} from "../ServicePage";

const service: ServicePageData = {
  "slug": "ai-integration",
  "name": "Enterprise AI Integration Services",
  "seoTitle": "Enterprise AI Integration Services",
  "seoDescription": "AI integration for existing software: add generative AI, LLMs, RAG and assistants to your enterprise and SaaS applications. Discuss your AI project.",
  "headline": "Enterprise AI integration services for existing applications.",
  "introduction": "Indovate Technologies provides AI integration services for businesses looking to enhance existing software with artificial intelligence. We connect large language models, enterprise knowledge sources, intelligent assistants and AI-powered workflows with your applications through maintainable APIs, suitable architecture and appropriate security controls.",
  "offerings": [
    {
      "title": "Generative AI integration",
      "description": "Integrate generative AI capabilities into existing business software for information analysis, content generation, summarization and conversational interfaces."
    },
    {
      "title": "LLM API integration",
      "description": "Connect applications with large language models through structured APIs, input validation, response handling, authentication and usage monitoring."
    },
    {
      "title": "AI integration for SaaS products",
      "description": "Extend SaaS applications with AI assistants, intelligent search and business-specific AI features while respecting tenant boundaries and user permissions."
    },
    {
      "title": "Enterprise data and knowledge integration",
      "description": "Connect AI applications with approved enterprise documents, databases and knowledge sources through retrieval-augmented generation and suitable access controls."
    },
    {
      "title": "AI integration with ERP and CRM systems",
      "description": "Connect AI capabilities with existing enterprise applications to support information retrieval, reporting, document analysis and approved operational workflows."
    },
    {
      "title": "AI integration evaluation and monitoring",
      "description": "Evaluate response quality, integration reliability, latency, model usage and operational costs while incorporating appropriate monitoring and failure handling."
    }
  ],
  "useCases": [
    {
      "title": "Adding AI features to existing SaaS products",
      "description": "Enhance existing products with intelligent search, conversational assistants and AI-powered features without unnecessarily rebuilding the application."
    },
    {
      "title": "Enterprise knowledge integration",
      "description": "Connect internal business applications with relevant company knowledge to support information discovery and contextual assistance."
    },
    {
      "title": "AI-assisted business reporting",
      "description": "Integrate AI capabilities with authorized business data to assist teams with information analysis, summarization and reporting."
    },
    {
      "title": "Modernizing business applications with AI",
      "description": "Extend existing software with selected AI capabilities while preserving established business logic, application integrations and operational requirements."
    }
  ],
  "technologies": [
    "Python",
    "FastAPI",
    "Django",
    "Django REST Framework",
    "OpenAI",
    "Azure OpenAI",
    "Azure AI Search",
    "LangChain",
    "LangGraph",
    "Qdrant",
    "REST APIs",
    "PostgreSQL",
    "React",
    "Docker"
  ],
  "relatedServices": [
    {
      "name": "AI & Generative AI Development",
      "href": "/services/ai-development"
    },
    {
      "name": "Enterprise RAG Development Services",
      "href": "/services/rag-development"
    },
    {
      "name": "AI Agent Development Services",
      "href": "/services/ai-agent-development"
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
      "name": "Computer Vision Development",
      "href": "/services/computer-vision"
    }
  ],
  "ctaTitle": "Looking to integrate AI into your existing software?",
  "ctaDescription": "Share your existing application architecture, business objectives, available data and required AI capabilities. Our engineering team can help evaluate integration options, technical requirements and a suitable implementation approach."
};

export const metadata = createServiceMetadata(service);

export default function AIIntegrationPage() {
  return <ServicePage service={service} />;
}
