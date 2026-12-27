import Link from "next/link";
import { FiArrowRight } from "react-icons/fi";
import { caseStudies, getCaseStudyPath } from "@/lib/case-studies";
import styles from "../portfolio/CaseStudies.module.css";

export default function RelatedCaseStudies({ serviceSlug }: { serviceSlug: string }) {
  const studies = caseStudies.filter(study => study.services.some(service => service.slug === serviceSlug));
  if (!studies.length) return null;
  return (
    <section className={styles.directorySection} aria-labelledby="related-case-studies-heading">
      <div className="iv-container">
        <h2 id="related-case-studies-heading" className="iv-section-heading">Related case studies.</h2>
        <ul className={styles.relatedStudies}>
          {studies.map(study => (
            <li key={study.slug}>
              <Link href={getCaseStudyPath(study.slug)}>
                <div>
                  <h3>{study.name}</h3>
                  <p>{study.engagement}</p>
                  <p>{study.summary}</p>
                </div>
                <FiArrowRight aria-hidden="true" />
              </Link>
            </li>
          ))}
        </ul>
        <Link href="/portfolio#case-studies" className={styles.textLink}>Explore all case studies <FiArrowRight aria-hidden="true" /></Link>
      </div>
    </section>
  );
}
