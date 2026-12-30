import ServicePage, {
  createServiceMetadata,
  type ServicePageData,
} from "../ServicePage";

const service: ServicePageData = {
  slug: "white-label-development",

  name: "White-Label Development",

  seoTitle: "White-Label Software Development for Agencies",

  seoDescription: "White-label software development for agencies: web apps, AI and integrations built under your brand and run through your PM. Discuss a project with us.",

  headline: "White-label software development for agencies.",

  introduction: "Your clients ask for a customer portal, an AI assistant or a CRM integration, but your team handles strategy, design and marketing rather than engineering. Indovate Technologies builds that software for you, under your brand. You sell and manage the project, we design, build, test and deploy it, and your client deals only with you.",

  offerings: [
    {
      title: "Web applications and SaaS products",
      description: "Customer and partner portals, internal dashboards, operations tools and multi-tenant SaaS products with user roles and admin panels, built with React and Next.js on Django, FastAPI or Node.js and PostgreSQL.",
    },
    {
      title: "AI document assistants and RAG",
      description: "Assistants that answer from a client's own documents and show the source for every answer, with access controls on which documents each user can see.",
    },
    {
      title: "AI agents",
      description: "Agents that carry out multi-step tasks using a client's tools and data, built on OpenAI, Claude or Gemini models and tested against real questions before anything goes live.",
    },
    {
      title: "CRM and API integrations",
      description: "Connections between the tools your clients already use, such as HubSpot, web forms, Google Workspace and WhatsApp Business notifications.",
    },
    {
      title: "Workflow automation",
      description: "Automated flows built with n8n, Google Apps Script or custom code, delivered with logging and failure alerts.",
    },
    {
      title: "Deployment and CI/CD",
      description: "Deployment on AWS, Azure, Google Cloud or Vercel using Docker and GitHub Actions, so the software you hand over is ready to run in production.",
    },
  ],

  useCases: [
    {
      title: "Client requests beyond your team",
      description: "Say yes to the software and AI work your clients ask for, without hiring developers for each project.",
    },
    {
      title: "Adding AI to your agency's services",
      description: "Offer AI assistants, RAG systems and AI agents alongside your existing design, marketing or automation work.",
    },
    {
      title: "More projects than your developers can take",
      description: "Take on client projects that your in-house team does not have the capacity or the specialist skills to deliver.",
    },
    {
      title: "Testing a partner on a small project",
      description: "Start with a single integration or a proof of concept before committing larger client work to a new partner.",
    },
  ],

  additionalSections: [
    {
      id: "arrangement",
      label: "Working Arrangement",
      heading: "How the arrangement works.",
      items: [
        {
          title: "Your client stays yours",
          description: "You own the client relationship. We do not contact your client directly unless you ask us to.",
        },
        {
          title: "Your project manager runs the project",
          description: "We work through your project manager or account lead, with progress updates and working builds you can review and pass on to your client.",
        },
        {
          title: "Your brand on what the client sees",
          description: "Documentation, demo builds, admin panels and handover material carry your agency's name, not ours.",
        },
        {
          title: "Confidentiality, code and IP",
          description: "An NDA is available before you share a brief. The contract states that the code and IP written for the project go to your agency or to your client, whichever you prefer.",
        },
      ],
    },
    {
      id: "exclusions",
      label: "Scope",
      heading: "What we do not take on.",
      introduction: "To keep delivery dependable, we focus on the services above. If your client needs one of the following, we will tell you at the brief stage rather than take it on.",
      items: [
        {
          title: "Native mobile apps",
          description: "Native iOS and Android apps are not part of our current services.",
        },
        {
          title: "Other technology stacks",
          description: "We do not take on PHP or WordPress builds, Java or .NET projects, or Angular and Vue front ends.",
        },
        {
          title: "Enterprise platforms",
          description: "We do not offer Salesforce administration, SAP or Microsoft Dynamics work.",
        },
      ],
    },
  ],

  technologies: [
    "React",
    "Next.js",
    "TypeScript",
    "Node.js",
    "Django",
    "FastAPI",
    "PostgreSQL",
    "OpenAI",
    "Claude",
    "Gemini",
    "LangChain",
    "n8n",
    "HubSpot",
    "Docker",
    "GitHub Actions",
    "AWS",
  ],

  relatedServices: [
    {
      name: "Custom Software Development",
      href: "/services/custom-software-development",
    },
    {
      name: "SaaS Product Development",
      href: "/services/saas-product-development",
    },
    {
      name: "AI Document Assistant",
      href: "/services/ai-document-assistant",
    },
    {
      name: "AI Agent Development Services",
      href: "/services/ai-agent-development",
    },
    {
      name: "API and CRM Integrations",
      href: "/services/api-crm-integrations",
    },
    {
      name: "AI Workflow Automation Services",
      href: "/services/workflow-automation",
    },
    {
      name: "Cloud & DevOps Services",
      href: "/services/cloud-devops",
    },
    {
      name: "View all services",
      href: "/services",
    },
  ],

  ctaTitle: "Tell us what your clients are asking for.",

  ctaDescription: "Share a brief, or simply the type of work you turn down today, and we will reply with how we would approach it.",
};

export const metadata = createServiceMetadata(service);

export default function WhiteLabelDevelopmentPage() {
  return <ServicePage service={service} />;
}
