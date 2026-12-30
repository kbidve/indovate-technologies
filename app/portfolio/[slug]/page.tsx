import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { FiArrowRight, FiBookOpen, FiDownload, FiExternalLink } from "react-icons/fi";
import { caseStudies, getCaseStudy, getCaseStudyImage, getCaseStudyPath, getCaseStudyPdf } from "@/lib/case-studies";
import { withBrand } from "@/lib/seo";
import styles from "../CaseStudies.module.css";

const siteUrl = "https://www.indovatetechnologies.com";
type PageProps = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return caseStudies.map(study => ({ slug: study.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const study = getCaseStudy((await params).slug);
  if (!study) notFound();
  const title = withBrand(study.seoTitle);
  const url = getCaseStudyPath(study.slug);
  const image = getCaseStudyImage(study.slug);
  return {
    title: { absolute: title },
    description: study.seoDescription,
    alternates: { canonical: url },
    openGraph: {
      title, description: study.seoDescription, url,
      siteName: "Indovate Technologies", type: "article",
      images: [{ url: image, width: 836, height: 469, alt: study.imageAlt }],
    },
    twitter: { card: "summary_large_image", title, description: study.seoDescription, images: [image] },
  };
}

export default async function CaseStudyPage({ params }: PageProps) {
  const study = getCaseStudy((await params).slug);
  if (!study) notFound();
  const url = siteUrl + getCaseStudyPath(study.slug);
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        "@id": url + "#breadcrumb",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: siteUrl + "/" },
          { "@type": "ListItem", position: 2, name: "Our Work", item: siteUrl + "/portfolio" },
          { "@type": "ListItem", position: 3, name: study.name, item: url },
        ],
      },
      {
        "@type": "Article",
        "@id": url + "#article",
        headline: study.name + ": " + study.headline,
        description: study.seoDescription,
        mainEntityOfPage: { "@type": "WebPage", "@id": url },
        image: siteUrl + getCaseStudyImage(study.slug),
        author: { "@id": siteUrl + "/#organization" },
        publisher: { "@id": siteUrl + "/#organization" },
        inLanguage: "en",
      },
    ],
  };
  return (
    <article className={styles.detail}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />
      <header className={styles.detailHeader}>
        <div className="iv-container">
          <nav className={styles.breadcrumb} aria-label="Breadcrumb">
            <ol>
              <li><Link href="/">Home</Link></li>
              <li><Link href="/portfolio#case-studies">Our Work</Link></li>
              <li aria-current="page">{study.name}</li>
            </ol>
          </nav>
          <div className={styles.heroGrid}>
            <div>
              <p className={styles.eyebrow}>{study.industry}</p>
              <h1>{study.name}</h1>
              <p className={styles.headline}>{study.headline}</p>
              <p className={styles.intro}>{study.summary}</p>
              <div className={styles.actions}>
                <Link href="/contact" className="iv-button-primary">Discuss Your Project <FiArrowRight aria-hidden="true" /></Link>
                <a href={getCaseStudyPdf(study.slug)} target="_blank" rel="noopener noreferrer" className="iv-button-secondary" aria-label={`View ${study.name} case study PDF (opens in a new tab)`}>
                  <FiBookOpen aria-hidden="true" /> View Case Study
                </a>
              </div>
              <p className={styles.caption}>
                5-page case study · {study.pdfSize} ·{" "}
                <a href={getCaseStudyPdf(study.slug)} download className={styles.downloadLink} aria-label={`Download ${study.name} case study PDF (${study.pdfSize})`}>
                  <FiDownload aria-hidden="true" /> Download PDF
                </a>
              </p>
            </div>
            <figure className={styles.figure}>
              <Image src={getCaseStudyImage(study.slug)} alt={study.imageAlt} width={836} height={469} sizes="(max-width: 850px) 100vw, 50vw" className={styles.cover} preload />
              <figcaption>AI-generated illustrative image; not a product screenshot.</figcaption>
            </figure>
          </div>
          <dl className={styles.facts}>
            <div><dt>Indovate engagement</dt><dd>{study.engagement}</dd></div>
            <div><dt>Focus</dt><dd>{study.focus}</dd></div>
            <div><dt>Intended users</dt><dd>{study.audience}</dd></div>
          </dl>
        </div>
      </header>
      <div className={`iv-container ${styles.body}`}>
        <section aria-labelledby="challenge-heading">
          <h2 id="challenge-heading">The challenge</h2>
          <p>{study.challenge}</p>
        </section>
        <section aria-labelledby="solution-heading">
          <h2 id="solution-heading">The solution</h2>
          <p>{study.solution}</p>
          <div className={styles.capabilities}>
            {study.capabilities.map(item => <div key={item.title}><h3>{item.title}</h3><p>{item.description}</p></div>)}
          </div>
        </section>
        <section aria-labelledby="technology-heading">
          <h2 id="technology-heading">Technology &amp; deployment context</h2>
          <p>{study.technology}</p>
        </section>
        <section aria-labelledby="value-heading">
          <h2 id="value-heading">Business value</h2>
          <div className={styles.capabilities}>
            {study.value.map(item => <div key={item.title}><h3>{item.title}</h3><p>{item.description}</p></div>)}
          </div>
          <p className={styles.caption}>These are product value drivers, not independently measured project results.</p>
        </section>
        <section className={styles.scope} aria-labelledby="scope-heading">
          <h2 id="scope-heading">Engagement &amp; evidence</h2>
          <p>{study.scope}</p>
          <h3>Public product sources</h3>
          <ul className={styles.sourceList}>
            {study.sources.map(source => <li key={source.href}><a href={source.href} target="_blank" rel="noopener noreferrer">{source.name} <FiExternalLink aria-hidden="true" /></a></li>)}
          </ul>
        </section>
        <section aria-labelledby="services-heading">
          <h2 id="services-heading">Related engineering services</h2>
          <ul className={styles.serviceLinks}>
            {study.services.map(service => <li key={service.slug}><Link href={`/services/${service.slug}`}>{service.name} <FiArrowRight aria-hidden="true" /></Link></li>)}
          </ul>
        </section>
        <section className={styles.cta} aria-labelledby="project-heading">
          <h2 id="project-heading">Planning a similar project?</h2>
          <p>Tell us about your business requirements, existing systems and priorities.</p>
          <div className={styles.actions}>
            <Link href="/contact" className="iv-button-primary">Discuss Your Project <FiArrowRight aria-hidden="true" /></Link>
            <Link href="/portfolio#case-studies" className="iv-button-secondary">Explore all case studies</Link>
          </div>
        </section>
      </div>
    </article>
  );
}
