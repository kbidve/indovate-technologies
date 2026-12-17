export type CaseStudy = {
  slug: string;
  name: string;
  industry: string;
  engagement: "End-to-end development" | "Project contribution";
  headline: string;
  summary: string;
  seoTitle: string;
  seoDescription: string;
  audience: string;
  focus: string;
  challenge: string;
  solution: string;
  capabilities: readonly { title: string; description: string }[];
  value: readonly { title: string; description: string }[];
  technology: string;
  scope: string;
  sources: readonly { name: string; href: string }[];
  services: readonly { name: string; slug: string }[];
  pdfSize: string;
  imageAlt: string;
};

export const caseStudies: readonly CaseStudy[] = [
  {
    slug: "livo-erp",
    name: "Livo EPMS",
    industry: "Real estate ERP & enterprise software",
    engagement: "End-to-end development",
    headline: "Connecting real estate operations in one platform",
    summary: "A configurable ERP and CRM for UAE real estate teams, connecting property, sales, finance, facilities and reporting workflows.",
    seoTitle: "Livo EPMS | Real Estate ERP Development Case Study",
    seoDescription: "Explore Indovate’s end-to-end Livo EPMS development engagement, a modular real estate ERP and CRM connecting property, finance and operations.",
    audience: "Property developers, property and facilities managers, finance and sales teams",
    focus: "UAE real estate · ERP & CRM",
    challenge: "Property transactions span sales, tenancy, maintenance and financial records. Disconnected tools can make it difficult to coordinate activities, reconcile transactions and maintain consistent portfolio reporting. Growing teams need configurable approvals and a shared operational context.",
    solution: "Indovate built Livo EPMS end to end. Its public product offering brings property lifecycle management together with customer relationships and supporting business functions in a configurable platform.",
    capabilities: [
      { title: "Commercial operations", description: "CRM pipelines, reservations, payment schedules, renewals and occupancy records." },
      { title: "Property & facilities", description: "Portfolio and unit management, work orders, service charges and asset operations." },
      { title: "Finance & business functions", description: "Ledger, payables, receivables, reconciliation, procurement and reporting." },
      { title: "Specialized workflows", description: "Document management, visitor workflows, valuation, defect tracking and support." },
    ],
    value: [
      { title: "Portfolio visibility", description: "Designed to bring assets, occupancy, sales and collections into a shared view." },
      { title: "Operational coordination", description: "Connects workflows across teams to reduce repeated data entry." },
      { title: "Traceability", description: "Links operational activity to financial records and reports." },
    ],
    technology: "The public product offers cloud and customer-hosted deployment options, configurable fields, approvals, templates and reports. The application framework and database are not publicly confirmed.",
    scope: "End-to-end development is based on Indovate’s supplied project history. Module descriptions reflect Livo’s public product offering. Individual customer outcomes, financial metrics and independently verified production measurements were not supplied.",
    sources: [
      { name: "Livo EPMS product overview", href: "https://livoerp.com/" },
      { name: "Finance modules", href: "https://livoerp.com/finance/" },
      { name: "Property management", href: "https://livoerp.com/property-management/" },
      { name: "Facilities management", href: "https://livoerp.com/facilities-management/" },
    ],
    services: [
      { name: "Custom ERP development", slug: "custom-erp-development" },
      { name: "Enterprise software solutions", slug: "enterprise-solutions" },
      { name: "Custom software development", slug: "custom-software-development" },
      { name: "API & CRM integrations", slug: "api-crm-integrations" },
    ],
    pdfSize: "1.1 MB",
    imageAlt: "AI-generated illustration of modern real estate in Dubai",
  },
  {
    slug: "qualibuddy",
    name: "Qualibuddy",
    industry: "Generative AI & enterprise knowledge",
    engagement: "End-to-end development",
    headline: "Making enterprise knowledge accessible through conversation",
    summary: "QualityAI’s enterprise knowledge assistant brings approved internal content into a retrieval-grounded conversational search experience.",
    seoTitle: "Qualibuddy | Enterprise RAG Development Case Study",
    seoDescription: "See Indovate’s end-to-end Qualibuddy development engagement, combining Azure-native retrieval, enterprise knowledge search and conversational AI.",
    audience: "Employees, knowledge teams and internal support teams",
    focus: "Enterprise RAG · Azure-native AI",
    challenge: "Employees often need to navigate scattered repositories to locate internal information. General-purpose AI may respond without adequate organizational context, and internal content must remain accessible only to appropriately authorized users.",
    solution: "Indovate developed Qualibuddy end to end. Its published product workflow connects enterprise sign-in and indexed internal material with retrieval-augmented generation, document assistance and conversation management.",
    capabilities: [
      { title: "Knowledge ingestion & search", description: "Document indexing and SharePoint synchronization help users discover approved information." },
      { title: "Retrieval-grounded answers", description: "Relevant organizational context supports natural-language question answering." },
      { title: "Document assistance", description: "Document summarization, conversation history and a separate external-query flow." },
      { title: "Enterprise governance", description: "Enterprise sign-in, access-aware controls and usage reporting support responsible access." },
    ],
    value: [
      { title: "Discovery", description: "Makes internal information searchable through natural-language questions." },
      { title: "Productivity", description: "Designed to reduce repeated manual searches and routine support requests." },
      { title: "Governance", description: "Supports knowledge access aligned with enterprise permissions." },
    ],
    technology: "QualityAI’s public overview references Azure storage, Azure AI Search, Azure OpenAI, enterprise single sign-on, SharePoint, REST APIs and retrieval-augmented generation.",
    scope: "End-to-end development is based on Indovate’s supplied project history. Published product capabilities and Azure references are attributed to QualityAI. No confidential architecture, measured savings, adoption count or client endorsement is asserted.",
    sources: [{ name: "QualityAI — Qualibuddy product and architecture", href: "https://www.quality-ai.com/accelerators/qualibuddy" }],
    services: [
      { name: "RAG development", slug: "rag-development" },
      { name: "AI document assistant development", slug: "ai-document-assistant" },
      { name: "AI development", slug: "ai-development" },
      { name: "Enterprise AI integration", slug: "ai-integration" },
    ],
    pdfSize: "0.9 MB",
    imageAlt: "AI-generated illustration of a professional using a laptop to access enterprise knowledge",
  },
  {
    slug: "hitachi-iq-studio",
    name: "Hitachi iQ Studio",
    industry: "Enterprise artificial intelligence",
    engagement: "Project contribution",
    headline: "Supporting the journey from AI experiments to operational agents",
    summary: "A contribution to an enterprise AI initiative focused on agent development, data connectivity and governance.",
    seoTitle: "Hitachi iQ Studio | Enterprise AI Project Case Study",
    seoDescription: "Read about Indovate’s contribution to the Hitachi iQ Studio project and the public platform’s approach to enterprise AI agents and governance.",
    audience: "Business users, data teams and enterprise IT",
    focus: "Agentic AI · Enterprise enablement",
    challenge: "Enterprise AI agents need useful and authorized context from multiple business systems. Teams also need repeatable ways to build solutions while accounting for permissions, model oversight and deployment requirements.",
    solution: "Indovate contributed to the iQ Studio project. Hitachi Vantara’s published platform combines agent-design tools, enterprise connectivity and operational controls to help organizations move from isolated pilots toward governed AI workflows.",
    capabilities: [
      { title: "Agent design", description: "Visual tooling and reusable templates support teams with different technical backgrounds." },
      { title: "Enterprise connectivity", description: "Connectors and retrieval pipelines bring relevant business information into agent workflows." },
      { title: "Contextual intelligence", description: "Model orchestration, memory and agent patterns support multi-step interactions." },
      { title: "Governed operation", description: "Model controls, guardrails, audit trails and deployment options support oversight." },
    ],
    value: [
      { title: "Accessibility", description: "The platform aims to widen participation in AI agent development." },
      { title: "Repeatability", description: "Reusable design patterns can help teams avoid rebuilding every pilot." },
      { title: "Operational control", description: "Governance capabilities support oversight of data, models and agent behavior." },
    ],
    technology: "Hitachi Vantara’s published platform capabilities include RAG, vector databases, MCP connectivity, model orchestration, ServiceNow integration and deployment options. These describe the overall product, not Indovate-owned modules.",
    scope: "Indovate’s participation is based on its supplied project history. Product capabilities are attributed to Hitachi Vantara. Specific workstreams and delivery results remain confidential or unconfirmed; no direct commercial relationship, full-product ownership or delivery of specific modules is claimed.",
    sources: [
      { name: "Hitachi Vantara — iQ Studio solution overview", href: "https://www.hitachivantara.com/en-us/solutions/ai-analytics/hitachi-iq-studio" },
      { name: "iQ Studio solution profile", href: "https://www.hitachivantara.com/content/dam/hvac/pdfs/solution-profile/hitachi-iq-studio-solution-profile.pdf" },
    ],
    services: [
      { name: "AI agent development", slug: "ai-agent-development" },
      { name: "Enterprise AI integration", slug: "ai-integration" },
      { name: "AI development", slug: "ai-development" },
      { name: "RAG development", slug: "rag-development" },
    ],
    pdfSize: "1.1 MB",
    imageAlt: "AI-generated illustration of an enterprise data center",
  },
  {
    slug: "the-leadership-thread",
    name: "The Leadership Thread",
    industry: "Healthcare technology & practice development",
    engagement: "Project contribution",
    headline: "Supporting digital innovation for specialist practices",
    summary: "A contribution to a specialist dentistry initiative connecting practice intelligence, professional development and AI-assisted communication.",
    seoTitle: "The Leadership Thread | Healthcare Software Case Study",
    seoDescription: "Explore Indovate’s contribution to The Leadership Thread digital initiative, supporting specialist practice development and AI-enabled workflows.",
    audience: "Dental specialists, practice leaders and clinical teams",
    focus: "Specialist dentistry · Practice enablement",
    challenge: "Specialist practices need actionable insights about referrals, patient journeys and operations while balancing administrative responsibilities with clinical work. Fragmented information can make coordination and goal tracking more difficult.",
    solution: "Indovate contributed to The Leadership Thread project. Its public Moonshot offering combines leadership development with practice insights and operational planning, while Luminous extends the proposition into AI-assisted clinical communication.",
    capabilities: [
      { title: "Practice intelligence", description: "Benchmarking, performance insight and structured goal execution within the Moonshot offering." },
      { title: "Guided development", description: "Planning tools, workshops and coaching for practice teams." },
      { title: "AI-assisted communication", description: "Luminous is presented as a voice-first assistant for drafting clinical and referral communications." },
      { title: "Relationship insight", description: "Referral analytics and patient audit capabilities support visibility into engagement." },
    ],
    value: [
      { title: "Clarity", description: "Designed to make practice goals and operational activity easier to understand." },
      { title: "Administrative support", description: "Digital workflows aim to reduce friction in routine communication." },
      { title: "Coordination", description: "Practice information can support referral and patient follow-up." },
    ],
    technology: "The public product context includes digital practice tools, AI-assisted analysis and communication workflows. The exact engineering stack and Indovate’s contributed components were not disclosed.",
    scope: "Indovate’s project participation is based on its supplied history. Described capabilities belong to the overall TLT offering. Specific workstreams, measured results, clinical claims and full-product responsibility are not attributed to Indovate.",
    sources: [
      { name: "The Leadership Thread — product overview", href: "https://theleadershipthread.com/" },
      { name: "Moonshot program", href: "https://theleadershipthread.com/moonshot-program/" },
      { name: "Luminous AI assistant", href: "https://theleadershipthread.com/luminous/" },
    ],
    services: [
      { name: "Custom software development", slug: "custom-software-development" },
      { name: "Web & SaaS development", slug: "web-saas-development" },
      { name: "AI development", slug: "ai-development" },
      { name: "Business process automation", slug: "business-automation" },
    ],
    pdfSize: "1.1 MB",
    imageAlt: "AI-generated illustration of professionals collaborating in a specialist practice",
  },
];

export function getCaseStudy(slug: string) {
  return caseStudies.find(study => study.slug === slug);
}

export function getCaseStudyPath(slug: string) {
  return `/portfolio/${slug}`;
}

export function getCaseStudyPdf(slug: string) {
  return `/case-studies/${slug}.pdf`;
}

export function getCaseStudyImage(slug: string) {
  return `/case-studies/${slug}.webp`;
}
