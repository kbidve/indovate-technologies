import ServicePage, {
  createServiceMetadata,
  type ServicePageData,
} from "../ServicePage";

const service: ServicePageData = {
  slug: "rag-development",

  name: "RAG Development Services",

  seoTitle: "Enterprise RAG Development Services",

  seoDescription:
    "Build custom RAG solutions with enterprise document retrieval, vector search, LLM integration and access controls. Discuss your RAG project with us.",

  headline:
    "Custom RAG development services for enterprise AI.",

  introduction:
    "Indovate Technologies develops retrieval-augmented generation (RAG) systems that connect large language models with enterprise documents, databases and business knowledge. We help organizations build AI applications that retrieve relevant information, generate context-grounded responses and integrate with existing business systems.",

  offerings: [
    {
      title: "Enterprise RAG system development",
      description:
        "Develop retrieval-augmented generation applications that connect enterprise knowledge sources with large language models through structured retrieval pipelines.",
    },
    {
      title: "Document ingestion and processing",
      description:
        "Build document processing pipelines for supported PDFs, business documents and enterprise knowledge sources, including text extraction, chunking and metadata management.",
    },
    {
      title: "Vector search and retrieval engineering",
      description:
        "Implement embedding generation, vector databases, semantic search and retrieval strategies suited to your business data and application requirements.",
    },
    {
      title: "Enterprise AI knowledge assistants",
      description:
        "Build conversational knowledge assistants that help authorized users retrieve information from internal documents and business resources.",
    },
    {
      title: "RAG evaluation and optimization",
      description:
        "Evaluate retrieval relevance, response grounding, answer quality, latency and model usage to identify opportunities for improving system performance.",
    },
    {
      title: "RAG integration and deployment",
      description:
        "Integrate RAG capabilities into existing applications through APIs, authentication, access controls and suitable deployment architecture.",
    },
  ],

  useCases: [
    {
      title: "Internal enterprise knowledge search",
      description:
        "Help employees discover relevant information across policies, documentation and internal knowledge sources.",
    },
    {
      title: "Intelligent document analysis",
      description:
        "Retrieve and summarize relevant information from contracts, reports, proposals and other supported business documents.",
    },
    {
      title: "AI-powered customer support",
      description:
        "Build knowledge-grounded support assistants using approved product documentation and support resources.",
    },
    {
      title: "RFP and proposal assistance",
      description:
        "Retrieve relevant organizational knowledge and assist teams in preparing proposal responses with appropriate human review.",
    },
  ],

  technologies: [
    "Python",
    "FastAPI",
    "LangChain",
    "LangGraph",
    "Azure OpenAI",
    "Azure AI Search",
    "Qdrant",
    "ChromaDB",
    "Vector Embeddings",
    "PostgreSQL",
    "REST APIs",
    "Docker",
  ],

  relatedServices: [
    {
      name: "AI & Generative AI Development",
      href: "/services/ai-development",
    },
    {
      name: "AI & Business Process Automation",
      href: "/services/business-automation",
    },
    {
      name: "Custom Software Development",
      href: "/services/custom-software-development",
    },
    {
      name: "View all services",
      href: "/services",
    },
  ],

  ctaTitle:
    "Looking for a RAG development partner?",

  ctaDescription:
    "Tell us about your enterprise data, document sources, users, security requirements and expected outcomes. Our engineering team can help evaluate a suitable retrieval architecture and define your RAG development scope.",
};

export const metadata = createServiceMetadata(service);

export default function RAGDevelopmentPage() {
  return <ServicePage service={service} />;
}
