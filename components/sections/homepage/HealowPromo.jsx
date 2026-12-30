import { useId } from "react";
import { FiExternalLink, FiSmartphone } from "react-icons/fi";
import Image from "@/components/ui/Image";
import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";
import styles from "./HealowPromo.module.css";

export default function HealowPromo({
  portalHref = "/patient/healow",
  practiceCode = "FIDADD",
  headingLevel = "h2",
  phoneImageSrc = "/images/HomePage/healow/HealowPhone.png",
}) {
  const Heading = headingLevel === "h1" ? "h1" : "h2";
  const headingId = useId();

  return (
    <section className={styles.promo} aria-labelledby={headingId}>
      <Container>
        <div className={styles.card}>
          <div className={styles.content}>
            <Heading id={headingId} className={styles.headline}>
              Healow Patient Portal
            </Heading>

            <p className={styles.copy}>
              Manage your care anytime with healow, a third-party patient portal
              and app for booking visits, checking in, viewing test results,
              video visits, and prescription requests. Patients and approved
              family members or caregivers can log in from a phone or computer.
            </p>

            {practiceCode ? (
              <p className={styles.subtitle}>
                Mobile app clinic code: <strong>{practiceCode}</strong>
              </p>
            ) : null}

            <div className={styles.actions}>
              <Button href={portalHref}>
                Healow Portal
                <FiExternalLink
                  aria-hidden="true"
                  style={{
                    display: "inline-block",
                    verticalAlign: "-0.125em",
                    marginLeft: "0.45em",
                  }}
                />
              </Button>
            </div>
          </div>

          <div className={styles.visual} aria-hidden="true">
            {phoneImageSrc ? (
              <Image
                src={phoneImageSrc}
                alt=""
                fill
                className={styles.image}
                sizes="(max-width: 760px) 90vw, 45vw"
              />
            ) : (
              <div className={styles.fallback}>
                <span>healow Patient Portal</span>
              </div>
            )}
          </div>
        </div>
      </Container>
    </section>
  );
}