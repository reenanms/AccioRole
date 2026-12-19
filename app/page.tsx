import ConfettiButton from "./confetti";
import styles from "./page.module.css";

export default function Home() {
  return (
    <main className={styles.page}>
      <span className={styles.logo}>
        <span className={styles.logoMark} aria-hidden="true">
          A
        </span>
        AccioRole
      </span>

      <span className={styles.badge}>Under construction</span>

      <h1 className={styles.title}>
        Summon the <span className={styles.highlight}>right role</span>.
      </h1>

      <p className={styles.subtitle}>
        One career profile, a tailored resume for every job. We are building
        AccioRole right now. Please check back soon.
      </p>

      <div className={styles.actions}>
        <a
          className={`${styles.button} ${styles.primary}`}
          href="https://github.com/reenanms/AccioRole"
          target="_blank"
          rel="noopener noreferrer"
        >
          Follow on GitHub
        </a>
        <ConfettiButton className={`${styles.button} ${styles.secondary}`}>
          Celebrate
        </ConfettiButton>
      </div>
    </main>
  );
}
