"use client";

import { FiExternalLink } from "react-icons/fi";
import styles from "./portalSupport.module.css";

const PRACTICE_CODE = "FDIADD";

const steps = [
  {
    num: "1",
    title: "Request Access",
    desc: "Ask our front desk during a visit or call 671-649-8638 to receive your portal invitation link."
  },
  {
    num: "2",
    title: "Create Credentials",
    desc: "Open the registration link sent to your email to set up your username and password."
  },
  {
    num: "3",
    title: "Log In & Manage",
    desc: (
      <>
        Sign in on the web or in the healow app using clinic code{" "}
        <strong>{PRACTICE_CODE}</strong> to book visits, check in, view results,
        and manage care.
      </>
    )
  }
];

export default function PortalSupport() {
  return (
    <section className={styles.section}>
      <div className={styles.header}>
        <h2 className={styles.sectionTitle}>How to Get Started</h2>
        <p className={styles.sectionSubtitle}>
          Follow three simple steps to activate and access your patient portal account.
        </p>
      </div>

      <div className={styles.stepsGrid}>
        {steps.map((step) => (
          <div key={step.num} className={styles.stepCard}>
            <div className={styles.stepNumber}>{step.num}</div>
            <h3 className={styles.stepTitle}>{step.title}</h3>
            <p className={styles.stepDesc}>{step.desc}</p>
          </div>
        ))}
      </div>

      <div className={styles.calloutBanner}>
        <div className={styles.calloutText}>
          <span className={styles.calloutTag}>ACCOUNT RECOVERY</span>
          <h3 className={styles.calloutTitle}>Need Help Accessing Your Account?</h3>
          <p className={styles.calloutDesc}>
            Forgot your password or locked out? Use healow account recovery, or call
            671-649-8638 if you cannot find clinic code{" "}
            <strong>{PRACTICE_CODE}</strong>.
          </p>
        </div>
        <a
          href="https://healowhelp.com/home/healowhelp.html"
          target="_blank"
          rel="noopener noreferrer"
          className={styles.calloutCta}
        >
          Portal Support <FiExternalLink size={16} />
        </a>
      </div>
    </section>
  );
}