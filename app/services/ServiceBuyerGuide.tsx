import Link from "next/link";
import styles from "./ServicePage.module.css";

type BuyerGuide = {
  process: {
    title: string;
    description: string;
  }[];
  questions: {
    question: string;
    answer: string;
  }[];
};

const guides: Record<string, BuyerGuide> = {
  "workflow-automation": {
    "process": [
      {
        "title": "Workflow and process assessment",
        "description": "Identify existing business processes, repetitive tasks, application dependencies, decision rules, approval requirements and operational bottlenecks."
      },
      {
        "title": "Automation architecture and implementation",
        "description": "Develop structured workflows, application integrations, conditional logic, AI capabilities and human review mechanisms based on project requirements."
      },
      {
        "title": "Validation and operational rollout",
        "description": "Evaluate workflow accuracy, execution reliability, access controls, exception handling, monitoring and recovery requirements before production rollout."
      }
    ],
    "questions": [
      {
        "question": "How much do AI workflow automation services cost?",
        "answer": "Costs depend on workflow complexity, document volumes, application integrations, model usage, security requirements and infrastructure. An estimate can be prepared after assessing your processes."
      },
      {
        "question": "Does every automated workflow require artificial intelligence?",
        "answer": "No. Predictable tasks can often be automated using rules and application integrations. AI is useful for tasks involving unstructured information, language understanding or contextual analysis."
      },
      {
        "question": "Can workflow automation integrate with existing business software?",
        "answer": "Yes. Workflows can connect existing applications through supported APIs, webhooks, databases and authorized data exchange mechanisms."
      },
      {
        "question": "Can automated workflows include human approvals?",
        "answer": "Yes. Workflows can include review checkpoints, approval rules, escalation paths and permission-based controls for sensitive or uncertain decisions."
      },
      {
        "question": "How are automated workflow failures handled?",
        "answer": "Workflows can incorporate validation, execution logs, retry policies, duplicate prevention, exception handling and manual review mechanisms based on operational requirements."
      }
    ]
  },

  "backend-development": {
    "process": [
      {
        "title": "Technical requirements and architecture assessment",
        "description": "Review business requirements, existing applications, data models, API consumers, security needs and expected workloads to define the backend architecture."
      },
      {
        "title": "Backend development and system integration",
        "description": "Develop application services, database models, APIs, authentication, background processing and required integrations using maintainable engineering practices."
      },
      {
        "title": "Testing and production readiness",
        "description": "Validate API functionality, business logic, permissions, database operations, error handling and deployment requirements before production rollout."
      }
    ],
    "questions": [
      {
        "question": "How much do backend development services cost?",
        "answer": "Costs depend on application complexity, API requirements, database architecture, integrations, security needs and development scope. A project estimate can be prepared after assessing your technical requirements."
      },
      {
        "question": "Do you provide Python backend development services?",
        "answer": "Yes. Our backend engineering capabilities include Python, Django, Django REST Framework and FastAPI for business applications, APIs, SaaS platforms and AI-powered systems."
      },
      {
        "question": "Can you develop APIs for an existing frontend application?",
        "answer": "Yes. We can develop backend APIs for existing React, Angular and other frontend applications based on their data requirements, authentication mechanisms and integration needs."
      },
      {
        "question": "Can you improve an existing backend's performance?",
        "answer": "We can review API response times, database queries, indexing, caching, background tasks and application architecture to identify and validate performance improvements."
      },
      {
        "question": "Do all backend applications require microservices?",
        "answer": "No. A modular monolithic architecture may be more appropriate for many applications. Microservices should be considered when independent deployment, workload separation or organizational requirements justify the additional complexity."
      }
    ]
  },

  "custom-erp-development": {
    "process": [
      {
        "title": "Business process and requirements assessment",
        "description": "Review departmental workflows, existing applications, business rules, reporting requirements and data sources to define the required ERP modules."
      },
      {
        "title": "ERP architecture and module development",
        "description": "Design centralized data structures, application interfaces, business modules, permissions and system integrations around your operational requirements."
      },
      {
        "title": "Data validation and phased implementation",
        "description": "Validate business workflows, data migration, reporting accuracy and access controls before planning user onboarding and phased production rollout."
      }
    ],
    "questions": [
      {
        "question": "How much does custom ERP software development cost?",
        "answer": "Costs depend on the number of ERP modules, business workflow complexity, integrations, data migration, security requirements and deployment infrastructure. A project estimate can be prepared after reviewing your requirements."
      },
      {
        "question": "What is the difference between custom ERP and off-the-shelf ERP?",
        "answer": "Off-the-shelf ERP provides predefined modules and workflows. Custom ERP can be designed around specific business processes, integrations and reporting requirements. The appropriate approach depends on business needs, budget and long-term maintenance costs."
      },
      {
        "question": "Can you integrate ERP with our existing business applications?",
        "answer": "Yes. ERP integrations can be developed using supported APIs, databases and data exchange mechanisms, depending on the interfaces and permissions available in your existing systems."
      },
      {
        "question": "Can existing business data be migrated into a new ERP system?",
        "answer": "Data migration can be planned through source assessment, data mapping, transformation and validation. Migration requirements depend on the quality, volume and structure of existing business records."
      },
      {
        "question": "Can ERP software be implemented in phases?",
        "answer": "Yes. ERP development can be organized into prioritized modules and phased releases to support controlled testing, user onboarding and operational adoption."
      }
    ]
  },

  "saas-product-development": {
    "process": [
      {
        "title": "Product discovery and MVP planning",
        "description": "Define target customers, core product workflows, pricing model, essential features and technical requirements for the initial release."
      },
      {
        "title": "SaaS architecture and development",
        "description": "Develop product interfaces, backend services, tenant architecture, customer management and required subscription integrations."
      },
      {
        "title": "Product validation and launch",
        "description": "Validate tenant isolation, application functionality, billing workflows, performance and deployment readiness before planning the product launch."
      }
    ],
    "questions": [
      {
        "question": "How much does SaaS product development cost?",
        "answer": "Costs depend on product complexity, required features, tenant architecture, billing integrations, security requirements and infrastructure. A project estimate can be prepared after reviewing the development scope."
      },
      {
        "question": "Can you develop a SaaS MVP for a startup?",
        "answer": "Yes. We can help identify essential features and develop an initial SaaS product suitable for gathering customer feedback and validating business requirements."
      },
      {
        "question": "What is multi-tenant SaaS architecture?",
        "answer": "Multi-tenant architecture allows a software platform to serve multiple customer organizations while maintaining appropriate separation of their data, users, permissions and configurations."
      },
      {
        "question": "Can you integrate subscription billing into our SaaS product?",
        "answer": "Yes. Subscription billing can be integrated using suitable payment providers, plan management, webhooks and application-level feature access controls."
      },
      {
        "question": "Can you add AI features to an existing SaaS platform?",
        "answer": "Yes. AI assistants, retrieval systems and intelligent workflows can be integrated into existing SaaS products, subject to architecture, security and tenant isolation requirements."
      }
    ]
  },

  "ai-integration": {
    "process": [
      {
        "title": "Application and integration assessment",
        "description": "Review your existing software architecture, APIs, data sources, user permissions and business objectives to identify suitable AI integration opportunities."
      },
      {
        "title": "AI architecture and implementation",
        "description": "Select suitable models, integration interfaces, retrieval strategies and application workflows based on your technical and operational requirements."
      },
      {
        "title": "Validation and production rollout",
        "description": "Evaluate response quality, application compatibility, security controls, latency and failure handling before introducing AI features into production."
      }
    ],
    "questions": [
      {
        "question": "Can you integrate AI into our existing software?",
        "answer": "Yes. AI capabilities can often be integrated through APIs and supporting services without rebuilding the entire application. The approach depends on your existing architecture and requirements."
      },
      {
        "question": "How much do enterprise AI integration services cost?",
        "answer": "Costs depend on application complexity, required AI capabilities, data integrations, model usage, security requirements and development scope. An estimate can be prepared after technical assessment."
      },
      {
        "question": "Can you integrate OpenAI or Azure OpenAI into business applications?",
        "answer": "Yes. Our engineering capabilities include integration with OpenAI and Azure OpenAI, subject to model availability, infrastructure requirements and organizational data-handling policies."
      },
      {
        "question": "Can AI integration preserve existing user permissions?",
        "answer": "AI integrations can incorporate application authentication, role-based permissions and document-level access controls. These controls must be designed and validated for the specific application."
      },
      {
        "question": "Do we need to train our own AI model?",
        "answer": "Not necessarily. Many business applications can use existing models combined with retrieval systems, structured prompts and application integrations. Custom model training should be evaluated only when justified by the requirements."
      }
    ]
  },

  "ai-agent-development": {
    "process": [
      {
        "title": "Agent requirements and workflow assessment",
        "description": "Identify the business tasks, required tools, data sources, user permissions and expected outcomes for the AI agent."
      },
      {
        "title": "Agent architecture and development",
        "description": "Design agent workflows, model integration, tool interfaces, execution limits, state management and appropriate human approval mechanisms."
      },
      {
        "title": "Evaluation and production deployment",
        "description": "Test task completion, tool selection, access controls, failure handling and operational performance before production rollout."
      }
    ],
    "questions": [
      {
        "question": "What is the difference between an AI agent and a chatbot?",
        "answer": "A chatbot primarily handles conversational interactions. An AI agent may also use approved tools, retrieve information, make workflow decisions and execute defined tasks within controlled boundaries."
      },
      {
        "question": "Can AI agents integrate with existing business software?",
        "answer": "Yes. AI agents can integrate with existing applications, databases and business systems through suitable APIs, authentication and permission controls."
      },
      {
        "question": "How much does custom AI agent development cost?",
        "answer": "Development costs depend on workflow complexity, model usage, required integrations, security requirements and deployment infrastructure. A project estimate can be prepared after assessing your requirements."
      },
      {
        "question": "Can AI agents operate without human supervision?",
        "answer": "The appropriate level of autonomy depends on the task and its risks. Sensitive actions should use defined permissions, validation, execution limits and human approvals where necessary."
      },
      {
        "question": "Do all business AI applications need multiple agents?",
        "answer": "No. A single agent or structured workflow may be more reliable and maintainable for many applications. Multi-agent architectures should be selected when they provide a clear benefit."
      }
    ]
  },

  "rag-development": {
    "process": [
      {
        "title": "Data and requirements assessment",
        "description": "Review your knowledge sources, document formats, user requirements, access permissions and expected AI use cases."
      },
      {
        "title": "Retrieval architecture and development",
        "description": "Design ingestion, embeddings, retrieval, model integration and application workflows around your enterprise requirements."
      },
      {
        "title": "Evaluation and production integration",
        "description": "Evaluate retrieval relevance, response grounding, access controls and operational requirements before production rollout."
      }
    ],
    "questions": [
      {
        "question": "How much does RAG development cost?",
        "answer": "Costs depend on document volume, data integrations, retrieval complexity, security requirements, model usage and deployment infrastructure. We can prepare a project estimate after reviewing your requirements."
      },
      {
        "question": "Can RAG work with private enterprise documents?",
        "answer": "Yes. RAG systems can retrieve information from private knowledge sources when appropriate authentication, document permissions and data-handling controls are implemented."
      },
      {
        "question": "Does RAG eliminate AI hallucinations?",
        "answer": "RAG can improve response grounding by supplying relevant context, but it cannot guarantee completely accurate answers. Retrieval evaluation, response validation and appropriate human oversight remain important."
      },
      {
        "question": "Can you integrate RAG into an existing application?",
        "answer": "Yes. RAG capabilities can be integrated into existing applications through APIs and suitable authentication, retrieval and model integration architecture."
      }
    ]
  },

  "custom-software-development": {
    process: [
      {
        title: "Discovery & requirements",
        description:
          "Understand your business processes, existing applications, users and technical requirements to define the project scope.",
      },
      {
        title: "Architecture & development",
        description:
          "Plan the application architecture, integrations and development milestones around your business requirements.",
      },
      {
        title: "Testing & production delivery",
        description:
          "Validate application functionality, integrations and deployment requirements before planning the production release.",
      },
    ],
    questions: [
      {
        question: "How much does custom software development cost?",
        answer:
          "Development costs depend on application complexity, required features, integrations, security requirements and delivery scope. A project estimate can be prepared after reviewing your requirements.",
      },
      {
        question: "Can you modernize our existing software?",
        answer:
          "Yes. We can review existing applications, identify modernization opportunities and plan improvements to frontend interfaces, backend architecture and system integrations.",
      },
      {
        question: "Can you work with international businesses?",
        answer:
          "We work remotely with businesses worldwide. Communication schedules, project milestones and reporting arrangements can be agreed during project planning.",
      },
    ],
  },

  "ai-development": {
    process: [
      {
        title: "AI opportunity assessment",
        description:
          "Review your business objectives, available data and existing applications to identify suitable AI use cases.",
      },
      {
        title: "Architecture & AI development",
        description:
          "Select an appropriate model, retrieval architecture, integration approach and evaluation strategy for your application.",
      },
      {
        title: "Evaluation & integration",
        description:
          "Evaluate response quality, retrieval relevance and workflow reliability before integrating AI capabilities into production applications.",
      },
    ],
    questions: [
      {
        question: "How much does AI development cost?",
        answer:
          "AI development costs depend on data complexity, model selection, retrieval requirements, integrations and infrastructure. Model usage and hosting costs should also be considered.",
      },
      {
        question: "Can you integrate generative AI into existing applications?",
        answer:
          "Yes. AI capabilities can be integrated into existing applications through APIs, retrieval systems and controlled workflows, depending on the architecture and business requirements.",
      },
      {
        question: "Can you develop AI using private company documents?",
        answer:
          "We develop RAG systems that retrieve relevant information from enterprise knowledge sources. Data permissions, access controls and model-provider requirements are evaluated during architecture planning.",
      },
    ],
  },

  "web-saas-development": {
    "process": [
      {
        "title": "User and application discovery",
        "description": "Review user requirements, business workflows, existing applications and interface requirements."
      },
      {
        "title": "Application design and development",
        "description": "Build responsive interfaces, backend integrations and required application functionality."
      },
      {
        "title": "Validation and deployment",
        "description": "Test application workflows, accessibility, responsive behavior and deployment requirements."
      }
    ],
    "questions": [
      {
        "question": "How much does custom web application development cost?",
        "answer": "Costs depend on user interfaces, business functionality, backend requirements, integrations and deployment scope."
      },
      {
        "question": "Can you modernize our existing web application?",
        "answer": "Yes. We can review existing interfaces, architecture and integrations to identify suitable modernization opportunities."
      },
      {
        "question": "Can you build customer portals and internal dashboards?",
        "answer": "Yes. We develop customer-facing and internal business applications with appropriate authentication, permissions and data integrations."
      }
    ]
  },

  "enterprise-solutions": {
    "process": [
      {
        "title": "Enterprise requirements assessment",
        "description": "Review departmental needs, existing applications, business information and integration requirements."
      },
      {
        "title": "Application architecture and development",
        "description": "Develop business-specific application modules, interfaces, permissions and system integrations."
      },
      {
        "title": "Validation and phased rollout",
        "description": "Validate operational functionality, reporting, data access and implementation requirements."
      }
    ],
    "questions": [
      {
        "question": "How much does enterprise software development cost?",
        "answer": "Costs depend on required functionality, application complexity, integrations, security requirements and implementation scope."
      },
      {
        "question": "Do we need a complete ERP system or a dedicated enterprise application?",
        "answer": "The appropriate solution depends on your operational requirements. A dedicated application may be sufficient when only specific departmental functions need improvement."
      },
      {
        "question": "Can you modernize existing enterprise applications?",
        "answer": "Yes. We can evaluate existing architecture, interfaces and integrations to identify suitable modernization opportunities."
      }
    ]
  },

  "business-automation": {
    "process": [
      {
        "title": "Automation opportunity assessment",
        "description": "Review manual processes, operational challenges and existing applications to identify suitable automation opportunities."
      },
      {
        "title": "Prioritization and solution development",
        "description": "Select appropriate automation techniques based on business value, process complexity and integration requirements."
      },
      {
        "title": "Operational validation",
        "description": "Evaluate process reliability, user requirements and operational outcomes before expanding automation."
      }
    ],
    "questions": [
      {
        "question": "Which business processes should we automate first?",
        "answer": "Start with repetitive, well-defined activities where automation can reduce manual effort and improve operational consistency."
      },
      {
        "question": "How much do business process automation services cost?",
        "answer": "Costs depend on process complexity, existing applications, integration requirements and the required automation scope."
      },
      {
        "question": "Is AI necessary for business process automation?",
        "answer": "No. Many predictable business processes can be automated using rules and software integrations. AI should be used where contextual analysis or unstructured information makes it appropriate."
      }
    ]
  },

  "cloud-devops": {
    process: [
      {
        title: "Infrastructure assessment",
        description:
          "Review application architecture, hosting environments, deployment processes and operational requirements.",
      },
      {
        title: "Cloud engineering & automation",
        description:
          "Configure suitable infrastructure, containerization, release pipelines and environment settings based on application requirements.",
      },
      {
        title: "Production readiness",
        description:
          "Validate deployment workflows, monitoring, access controls and operational requirements before planning production delivery.",
      },
    ],
    questions: [
      {
        question: "How much do cloud and DevOps services cost?",
        answer:
          "Costs depend on infrastructure complexity, application workloads, deployment requirements and ongoing operational needs. Cloud-provider charges should be estimated separately.",
      },
      {
        question: "Can you improve our existing deployment pipeline?",
        answer:
          "Yes. We can review existing CI/CD workflows and identify opportunities to automate builds, testing and deployment processes.",
      },
      {
        question: "Do you work with AWS and Microsoft Azure?",
        answer:
          "Our cloud engineering capabilities include AWS and Microsoft Azure deployment, Docker, Kubernetes and CI/CD automation based on project requirements.",
      },
    ],
  },

  "white-label-development": {
    process: [
      {
        title: "Brief and NDA",
        description:
          "You share the requirement, and we sign an NDA first if you need one.",
      },
      {
        title: "Scoping",
        description:
          "We ask the technical questions, flag risks and suggest a scope. Where requirements are unclear, we suggest a short discovery or proof of concept first.",
      },
      {
        title: "Estimate and proposal",
        description:
          "You receive a written scope, timeline and quote that you can adapt and present to your client.",
      },
      {
        title: "Build",
        description:
          "We work in short cycles with working builds you can review. Changes are agreed before they are added to the scope.",
      },
      {
        title: "Testing",
        description:
          "We test features, integrations and, for AI work, answer quality against agreed questions.",
      },
      {
        title: "Deployment and handover",
        description:
          "We deploy to the agreed environment and hand over the code, credentials and documentation under your brand, with optional maintenance and support afterwards.",
      },
    ],
    questions: [
      {
        question: "Will my client know you are involved?",
        answer:
          "Not unless you tell them. We work through your team, under your brand, and we do not contact your client directly unless you ask us to.",
      },
      {
        question: "Who owns the code?",
        answer:
          "Your agency or your client, as set out in the contract. You receive the source code and documentation at handover.",
      },
      {
        question: "Will you sign an NDA before we share a brief?",
        answer:
          "Yes. We can sign an NDA before you share any project details.",
      },
      {
        question: "Can we start with a small project?",
        answer:
          "Yes. Many agencies prefer to test a partner on a small, well-defined piece of work first, such as a single integration or a proof of concept.",
      },
      {
        question: "Do you build AI features, or only websites and apps?",
        answer:
          "Both. Alongside web applications, we build AI document assistants, RAG systems, AI agents and workflow automation, and we can add AI features to software a client already has.",
      },
      {
        question: "How do you price white-label work?",
        answer:
          "Each project is quoted from its scope, so there are no list prices. Fixed-price projects, hourly work, monthly retainers, dedicated developers or teams and proofs of concept are all possible.",
      },
    ],
  },

  "computer-vision": {
    process: [
      {
        title: "Use-case call",
        description:
          "We discuss the task, the categories and where the result needs to go.",
      },
      {
        title: "Data review",
        description:
          "We look at a sample of your images and flag problems early: unclear categories, too few examples of some classes, or images that differ from real conditions.",
      },
      {
        title: "Proof of concept",
        description:
          "We train a first model and report accuracy for each category, including where it gets confused.",
      },
      {
        title: "Build and integration",
        description:
          "We improve the model, build the API and any review screen, and connect it to your system.",
      },
      {
        title: "Testing",
        description:
          "We test the model on images it has never seen and agree with you what level of performance is acceptable before go-live.",
      },
      {
        title: "Deployment and support",
        description:
          "We deploy to the agreed environment and hand over the code, model and documentation, with optional support including retraining.",
      },
    ],
    questions: [
      {
        question: "How many images do we need?",
        answer:
          "It depends on how many categories you have and how different they look. Because we fine-tune pre-trained models, a proof of concept can often start with a modest sample per category. The data review tells you whether you have enough before you spend more.",
      },
      {
        question: "How accurate will the model be?",
        answer:
          "We cannot promise a number before seeing your images. We measure accuracy for each category on images the model has not seen, show you where it makes mistakes, and agree an acceptable level with you before go-live.",
      },
      {
        question: "Can it work with our existing software?",
        answer:
          "Yes. The model sits behind an API, so any system that can send an image over HTTP can use it.",
      },
      {
        question: "Can it run on our own servers rather than in the cloud?",
        answer:
          "Yes. The ONNX model and the Docker service can run on your own infrastructure.",
      },
      {
        question: "What happens when the model is unsure?",
        answer:
          "Every prediction comes with a confidence score. Results below an agreed threshold can be sent to a person for review instead of being acted on automatically.",
      },
      {
        question: "How is a computer vision project priced?",
        answer:
          "Each project is quoted from its scope. Many start with a fixed-scope proof of concept, followed by a build priced once the data and integration are understood.",
      },
    ],
  },
};

export default function ServiceBuyerGuide({
  serviceSlug,
}: {
  serviceSlug: string;
}) {
  const guide = guides[serviceSlug];

  if (!guide) return null;

  return (
    <>
      <section
        id="project-planning"
        className={styles.surface}
        aria-labelledby="project-planning-heading"
      >
        <div className="iv-container">
          <p className="iv-section-label">
            Project Delivery
          </p>

          <h2
            id="project-planning-heading"
            className="iv-section-heading"
          >
            How we approach your project.
          </h2>

          <div className={styles.directory}>
            {guide.process.map((step, index) => (
              <article
                key={step.title}
                className={styles.offering}
              >
                <h3>
                  {index + 1}. {step.title}
                </h3>

                <p>{step.description}</p>
              </article>
            ))}
          </div>

          <p className={styles.bodyText}>
            Project scope, communication schedules, milestones
            and delivery requirements are agreed with each client.
          </p>

          <ul className={styles.related}>
            <li>
              <Link href="/portfolio">
                Explore our software and AI engineering portfolio
              </Link>
            </li>
          </ul>
        </div>
      </section>

      <section
        id="service-faq"
        className={styles.section}
        aria-labelledby="service-faq-heading"
      >
        <div className="iv-container">
          <p className="iv-section-label">
            Project Questions
          </p>

          <h2
            id="service-faq-heading"
            className="iv-section-heading"
          >
            Frequently asked questions.
          </h2>

          <div className={styles.directory}>
            {guide.questions.map((item) => (
              <article
                key={item.question}
                className={styles.offering}
              >
                <h3>{item.question}</h3>
                <p>{item.answer}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
