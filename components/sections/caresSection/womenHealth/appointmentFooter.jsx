import { useId } from "react";
import styles from "./appointmentFooter.module.css";

export default function AppointmentFooter({
  onRequestAppointment,
  appointmentHref = "#request-appointment",
}) {
  const headingId = useId();

  return (
    <section className={styles.section} aria-labelledby={headingId}>
      <div className={styles.card}>
        <div className={styles.copy}>
          <h2 id={headingId} className={styles.title}>
            Pregnant, or due for a checkup?
          </h2>
          <p className={styles.description}>
            Send us a request or call the office and we&rsquo;ll help you find a
            time. We see patients for prenatal care, annual exams, and any
            OB&#8209;GYN concern you want looked at.
          </p>
        </div>

        <div className={styles.actions}>
          {onRequestAppointment ? (
            <button
              type="button"
              onClick={onRequestAppointment}
              className={styles.primaryBtn}
            >
              Request an appointment
            </button>
          ) : (
            <a 
              href={"https://mycw188.ecwcloud.com/portal24196/jsp/100mp/login_otp.jsp"} className={styles.primaryBtn}
              target="_blank" 
              rel="noopener noreferrer" 
            >
              Request an appointment
            </a>
          )}

          <a href="tel:+16716498638" className={styles.secondaryBtn}>
            Call (671) 649-8638
          </a>
        </div>
      </div>
    </section>
  );
}