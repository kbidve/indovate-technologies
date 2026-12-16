"use client";

import {
  FiCalendar,
  FiArrowUpRight,
  FiVideo,
} from "react-icons/fi";

import {
  trackDiscoveryCallClick,
  type DiscoveryCallPlacement,
} from "@/lib/analytics-consent";

import { getDiscoveryCallUrl } from "@/lib/discovery-call";

import styles from "./DiscoveryCall.module.css";

type DiscoveryCallLinkProps = {
  placement: DiscoveryCallPlacement;
  primary?: boolean;
  onNavigate?: () => void;
};

export function DiscoveryCallLink({
  placement,
  primary = false,
  onNavigate,
}: DiscoveryCallLinkProps) {
  const url = getDiscoveryCallUrl();

  if (!url) return null;

  const buttonClass = primary
    ? "iv-button-primary"
    : "iv-button-secondary";

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className={buttonClass + " " + styles.bookingLink}
      data-discovery-call={placement}
      aria-label="Book a Discovery Call (opens in a new tab)"
      title="Book a Discovery Call"
      onClick={() => {
        trackDiscoveryCallClick(placement);
        onNavigate?.();
      }}
    >
      <FiCalendar size={18} aria-hidden="true" />
      <span>Book a Discovery Call</span>
      <FiArrowUpRight size={17} aria-hidden="true" />
    </a>
  );
}

export function DiscoveryCallSection() {
  if (!getDiscoveryCallUrl()) return null;

  return (
    <section
      id="discovery-call"
      className={styles.section}
      aria-labelledby="discovery-call-heading"
    >
      <div className="iv-container">
        <div className={styles.panel}>
          <div className={styles.content}>
            <p className="iv-section-label">
              Discovery Call
            </p>

            <h2
              id="discovery-call-heading"
              className="iv-section-heading"
            >
              Discuss your requirements with our engineering team.
            </h2>

            <p className={styles.description}>
              Schedule an introductory conversation about
              your business requirements, technical challenges
              and potential project scope.
            </p>

            <div className={styles.meeting}>
              <FiVideo size={19} aria-hidden="true" />
              <span>Online consultation</span>
            </div>
          </div>

          <div className={styles.actions}>
            <DiscoveryCallLink
              placement="contact_page"
              primary
            />

            <p className={styles.note}>
              Opens our external scheduling page.
              Select an available time that works for you.
            </p>

            <a
              href="#contact-form"
              className={styles.inquiryLink}
            >
              Prefer to send a project inquiry?
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
