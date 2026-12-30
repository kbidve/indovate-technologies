import Link from "next/link";
import styles from "./ServicePage.module.css";

const groups = [
  {
    "title": "Enterprise AI Engineering",
    "description": "Develop intelligent applications, knowledge-grounded AI systems and controlled AI agents.",
    "links": [
      {
        "name": "RAG Development Services",
        "href": "/services/rag-development"
      },
      {
        "name": "AI Agent Development Services",
        "href": "/services/ai-agent-development"
      },
      {
        "name": "Enterprise AI Integration Services",
        "href": "/services/ai-integration"
      },
      {
        "name": "AI Document Assistant",
        "href": "/services/ai-document-assistant"
      },
      {
        "name": "Computer Vision: Image Classification",
        "href": "/services/computer-vision"
      }
    ]
  },
  {
    "title": "SaaS Product Engineering",
    "description": "Build subscription-based software products and multi-tenant platforms.",
    "links": [
      {
        "name": "SaaS Product Development Services",
        "href": "/services/saas-product-development"
      }
    ]
  },
  {
    "title": "Enterprise Resource Planning",
    "description": "Connect business operations through custom ERP software.",
    "links": [
      {
        "name": "Custom ERP Development Services",
        "href": "/services/custom-erp-development"
      }
    ]
  },
  {
    "title": "Backend & API Engineering",
    "description": "Develop maintainable backend services, databases and application integrations.",
    "links": [
      {
        "name": "Backend Development Services",
        "href": "/services/backend-development"
      }
    ]
  },
  {
    "title": "Workflow Automation",
    "description": "Connect applications and automate structured business processes.",
    "links": [
      {
        "name": "AI Workflow Automation Services",
        "href": "/services/workflow-automation"
      },
      {
        "name": "API and CRM Integrations",
        "href": "/services/api-crm-integrations"
      }
    ]
  },
  {
    "title": "Agency Partnerships",
    "description": "Software and AI development delivered under your agency's brand.",
    "links": [
      {
        "name": "White-Label Development for Agencies",
        "href": "/services/white-label-development"
      }
    ]
  }
];

export default function SpecializedServices() {
  return (
    <section
      id="specialized-services"
      className={styles.surface}
      aria-labelledby="specialized-services-heading"
    >
      <div className="iv-container">
        <p className="iv-section-label">
          Specialized Engineering
        </p>

        <h2
          id="specialized-services-heading"
          className="iv-section-heading"
        >
          Find the right engineering expertise.
        </h2>

        <p className={styles.bodyText}>
          Explore dedicated software and AI development
          services for specific technical and business
          requirements.
        </p>

        <div className={styles.directory}>
          {groups.map(group => (
            <article
              key={group.title}
              className={styles.offering}
            >
              <h3>{group.title}</h3>
              <p>{group.description}</p>

              <ul className={styles.related}>
                {group.links.map(link => (
                  <li key={link.href}>
                    <Link href={link.href}>
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
