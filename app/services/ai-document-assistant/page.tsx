import ServicePage, {
  createServiceMetadata,
  type ServicePageData,
} from "../ServicePage";

const service: ServicePageData = {
  slug: "ai-document-assistant",

  name: "AI Document Assistant",

  seoTitle: "AI Document Assistant for Policies and Manuals",

  seoDescription: "An AI document assistant that answers staff questions from your own policies and manuals, with the source shown for every answer. Discuss a pilot with us.",

  headline: "An AI document assistant that answers from your own documents, with the source shown.",

  introduction: "Your team loses time searching policies, manuals and past proposals. Indovate Technologies builds an AI assistant that answers only from your documents, shows the passage each answer came from, and hands the question to a person when the documents do not contain the answer. Each project starts with a review of the questions people actually ask and the documents that answer them.",

  offerings: [
    {
      title: "Question and document review",
      description: "Map the questions your team asks most often and the policies, manuals and records that should answer them.",
    },
    {
      title: "Written solution design",
      description: "Agree the document sources, access rules, where answers appear (web, Slack, Teams or email) and what happens when no answer is found.",
    },
    {
      title: "Document ingestion and indexing",
      description: "Process PDFs, Word files, Google Docs, web pages and knowledge bases into a searchable index that is updated when documents change.",
    },
    {
      title: "Answers with citations",
      description: "Retrieval-augmented generation using OpenAI or Anthropic Claude models, with the source passage shown for every answer.",
    },
    {
      title: "Access control and escalation",
      description: "People only see answers from documents they are allowed to access, and unanswered questions are routed to a person instead of guessed.",
    },
    {
      title: "Accuracy check and handover",
      description: "Test the assistant on real questions before launch, then hand over an admin guide and the document update process.",
    },
  ],

  useCases: [
    {
      title: "HR and policy questions",
      description: "Give staff consistent answers on leave, travel, expenses and procedures, with a link to the governing policy.",
    },
    {
      title: "Proposal and tender preparation",
      description: "Find previous answers, approved descriptions and supporting material across past proposals.",
    },
    {
      title: "Operations manuals and SOPs",
      description: "Help field and support teams locate the right procedure without searching shared drives.",
    },
    {
      title: "Customer support knowledge",
      description: "Let support staff answer product and process questions from approved documentation.",
    },
  ],

  technologies: [
    "Python",
    "FastAPI",
    "LangChain",
    "LangGraph",
    "OpenAI",
    "Anthropic Claude",
    "Vector databases",
    "PostgreSQL",
    "Docker",
    "REST APIs",
  ],

  relatedServices: [
    {
      name: "RAG Development Services",
      href: "/services/rag-development",
    },
    {
      name: "Enterprise AI Integration Services",
      href: "/services/ai-integration",
    },
    {
      name: "AI & Generative AI Development",
      href: "/services/ai-development",
    },
    {
      name: "API and CRM Integrations",
      href: "/services/api-crm-integrations",
    },
    {
      name: "View all services",
      href: "/services",
    },
  ],

  ctaTitle: "Which questions does your team ask most?",

  ctaDescription: "Tell us which documents your team searches and the questions they need answered. We will review them and propose a practical design, delivery plan and price for your project. Your documents are processed only through model provider API terms that exclude training on your data.",
};

export const metadata = createServiceMetadata(service);

export default function AIDocumentAssistantPage() {
  return <ServicePage service={service} />;
}
