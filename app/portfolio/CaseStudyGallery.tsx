import Image from "next/image";
import Link from "next/link";
import { FiArrowRight, FiDownload } from "react-icons/fi";
import { caseStudies, getCaseStudyImage, getCaseStudyPath, getCaseStudyPdf } from "@/lib/case-studies";
import styles from "./CaseStudies.module.css";

export default function CaseStudyGallery() {
  return (
    <section id="case-studies" className={styles.directorySection} aria-labelledby="case-studies-heading">
      <div className="iv-container">
        <h2 id="case-studies-heading" className="iv-section-heading">Engineering case studies.</h2>
        <p className={styles.intro}>
          Explore our end-to-end product development engagements and contributions to complex software and AI initiatives.
        </p>
        <div className={styles.cards}>
          {caseStudies.map(study => (
            <article className={styles.card} key={study.slug}>
              <Link href={getCaseStudyPath(study.slug)} className={styles.cardImageLink} tabIndex={-1} aria-hidden="true">
                <Image
                  src={getCaseStudyImage(study.slug)}
                  alt=""
                  width={836}
                  height={469}
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 590px"
                  className={styles.cover}
                />
              </Link>
              <div className={styles.cardBody}>
                <p className={styles.eyebrow}>{study.industry}</p>
                <h3><Link href={getCaseStudyPath(study.slug)}>{study.name}</Link></h3>
                <p className={styles.engagement}>{study.engagement}</p>
                <p>{study.summary}</p>
                <div className={styles.cardActions}>
                  <Link className={styles.textLink} href={getCaseStudyPath(study.slug)}>
                    Read case study <FiArrowRight aria-hidden="true" />
                  </Link>
                  <a className={styles.pdfLink} href={getCaseStudyPdf(study.slug)} download aria-label={`Download ${study.name} case study PDF (${study.pdfSize})`}>
                    <FiDownload aria-hidden="true" /> PDF <span>· {study.pdfSize}</span>
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
