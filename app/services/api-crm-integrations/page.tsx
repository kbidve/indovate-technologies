import ServicePage, {
  createServiceMetadata,
  type ServicePageData,
} from "../ServicePage";

const service: ServicePageData = {
  slug: "api-crm-integrations",

  name: "API and CRM Integrations",

  seoTitle: "CRM Integration and API Automation Services",

  seoDescription: "CRM integration that ends manual re-keying: we connect your CRM, forms, spreadsheets and systems through APIs and automated workflows. Discuss your setup.",

  headline: "CRM integration that connects the tools you already use.",

  introduction: "When data is copied by hand between forms, spreadsheets, a CRM and accounting software, errors creep in and reports lag. Indovate Technologies connects those systems through their APIs and automates the steps between them, usually without replacing the tools your team already uses. Every integration logs its runs and alerts you when a sync fails.",

  offerings: [
    {
      title: "Process review",
      description: "Map where information is entered, copied and checked by hand, and which systems hold the source of truth.",
    },
    {
      title: "CRM integrations",
      description: "Send website and form enquiries into your CRM with deduplication, field mapping and owner assignment.",
    },
    {
      title: "API and webhook integrations",
      description: "Connect SaaS applications, payment providers and internal systems through their official APIs and webhooks.",
    },
    {
      title: "Google Workspace automation",
      description: "Replace manual reports and data handling with Google Sheets and Apps Script automations.",
    },
    {
      title: "Visible workflows",
      description: "n8n workflows that your team can inspect and adjust, with run history and error notifications.",
    },
    {
      title: "Handover and run guide",
      description: "Build and test with sample data, then hand over a run guide covering monitoring, failures and changes.",
    },
  ],

  useCases: [
    {
      title: "Enquiries to CRM",
      description: "Capture leads from web forms, email and WhatsApp into the CRM without manual entry.",
    },
    {
      title: "Sales to finance handover",
      description: "Pass won deals, customer details and invoices between CRM and accounting systems.",
    },
    {
      title: "Operational reporting",
      description: "Collect data from several tools into one scheduled report or dashboard.",
    },
    {
      title: "Customer notifications",
      description: "Send status updates through official messaging and email APIs when records change.",
    },
  ],

  technologies: [
    "REST APIs",
    "Webhooks",
    "n8n",
    "Google Apps Script",
    "Google Workspace",
    "WhatsApp Business Platform",
    "Python",
    "Node.js",
    "PostgreSQL",
    "Docker",
  ],

  relatedServices: [
    {
      name: "Business Process Automation",
      href: "/services/business-automation",
    },
    {
      name: "AI Workflow Automation Services",
      href: "/services/workflow-automation",
    },
    {
      name: "Backend Development Services",
      href: "/services/backend-development",
    },
    {
      name: "AI Document Assistant",
      href: "/services/ai-document-assistant",
    },
    {
      name: "White-Label Development for Agencies",
      href: "/services/white-label-development",
    },
    {
      name: "View all services",
      href: "/services",
    },
  ],

  ctaTitle: "Which process do you want to stop doing by hand?",

  ctaDescription: "Describe the tools involved and the steps your team repeats. We will review the systems and APIs and propose a practical integration design, delivery plan and price for your project.",
};

export const metadata = createServiceMetadata(service);

export default function APICRMIntegrationsPage() {
  return <ServicePage service={service} />;
}
