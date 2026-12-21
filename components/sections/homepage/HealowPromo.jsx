import { useId } from "react";
import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";
import styles from "./HealowPromo.module.css";

export default function HealowPromo({
  portalHref = "/patient-portal/",
  helpHref = "/contact/",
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
              Book visits and see test results online
            </Heading>

            <p className={styles.copy}>
                We use healow, a free and secure patient portal that keeps your care in one place, so you can check in anytime from your phone or computer.
            </p>

            <div className={styles.actions}>
              <Button href={portalHref}>Sign in to healow</Button>
              <a className={styles.helpLink} href={helpHref}>
                Need help signing in?
              </a>
            </div>
          </div>

          <div className={styles.visual} aria-hidden="true">
            {phoneImageSrc ? (
              <img
                className={styles.image}
                src={phoneImageSrc}
                alt=""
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