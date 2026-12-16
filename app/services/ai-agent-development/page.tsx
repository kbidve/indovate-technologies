import ServicePage, {
  createServiceMetadata,
  type ServicePageData,
} from "../ServicePage";

const service: ServicePageData = {
  "slug": "ai-agent-development",
  "name": "AI Agent Development Services",
  "seoTitle": "AI Agent Development Company",
  "seoDescription": "Custom AI agent development services for enterprise applications, intelligent assistants, tool integrations and automated workflows. Discuss your project.",
  "headline": "Custom AI agent development for business applications.",
  "introduction": "Indovate Technologies is an AI agent development company helping businesses build intelligent agents that interact with enterprise data, software applications and approved tools. We develop AI assistants, agentic workflows and multi-agent systems with appropriate access controls, evaluation, monitoring and human oversight.",
  "offerings": [
    {
      "title": "Custom AI agent development",
      "description": "Build AI agents designed around specific business objectives, application requirements and operational workflows."
    },
    {
      "title": "Enterprise AI assistants",
      "description": "Develop intelligent assistants that help employees retrieve information, analyze business data and perform approved tasks within enterprise applications."
    },
    {
      "title": "Multi-agent systems",
      "description": "Design coordinated AI agents with defined responsibilities, structured communication and controlled execution of multi-step tasks where a multi-agent architecture is appropriate."
    },
    {
      "title": "AI tool and API integration",
      "description": "Connect AI agents with business applications, databases and approved external tools through authenticated APIs and validated tool calls."
    },
    {
      "title": "Agentic workflow orchestration",
      "description": "Implement structured AI workflows using technologies such as LangChain and LangGraph, including state management, conditional execution and human approval steps."
    },
    {
      "title": "AI agent evaluation and monitoring",
      "description": "Evaluate task completion, tool selection, response quality, execution reliability, latency and operational costs before and after deployment."
    }
  ],
  "useCases": [
    {
      "title": "Enterprise operations assistants",
      "description": "Assist teams with internal operational tasks, information retrieval and approved business actions."
    },
    {
      "title": "Intelligent customer support",
      "description": "Develop AI agents that answer knowledge-grounded questions, assist with support requests and escalate complex issues to human teams."
    },
    {
      "title": "Document and proposal workflows",
      "description": "Coordinate document retrieval, information analysis and proposal preparation with suitable review and approval controls."
    },
    {
      "title": "AI-powered SaaS applications",
      "description": "Integrate intelligent agent capabilities into existing or new SaaS products through maintainable application architecture."
    }
  ],
  "technologies": [
    "Python",
    "FastAPI",
    "LangChain",
    "LangGraph",
    "Azure OpenAI",
    "Large Language Models",
    "Function Calling",
    "Vector Databases",
    "REST APIs",
    "PostgreSQL",
    "Redis",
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
      "name": "AI & Business Process Automation",
      "href": "/services/business-automation"
    },
    {
      "name": "Custom Software Development",
      "href": "/services/custom-software-development"
    }
  ],
  "ctaTitle": "Looking for an AI agent development partner?",
  "ctaDescription": "Tell us about your business objectives, existing applications, available data and the tasks you want an AI agent to perform. Our engineering team can help define a suitable architecture, integration approach and project scope."
};

export const metadata = createServiceMetadata(service);

export default function AIAgentDevelopmentPage() {
  return <ServicePage service={service} />;
}
