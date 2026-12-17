import { BookCallButton, ResumeButton } from "./cta";
import CloudStack from "./CloudStack";
import styles from "./Hero.module.css";

export default function Hero() {
  return (
    <section id="top" className={styles.hero} aria-labelledby="hero-title">
      <div className={styles.layout}>
        <div className={styles.intro}>
          <p className={styles.role}>
            <svg aria-hidden width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round">
              <path d="m12 3 10 5-10 5L2 8z" />
              <path d="m2 12 10 5 10-5M2 16l10 5 10-5" strokeLinecap="round" />
            </svg>
            Cloud &amp; AI Engineer
          </p>
          <h1 id="hero-title" className={styles.title}>
            Hi, I’m<br />
            Mehdi Salhi<span>.</span>
          </h1>
          <p className={styles.description}>
            I build cloud infrastructure on AWS and the AI systems that run on it.
          </p>
          <div className={styles.actions}>
            <a href="#projects" className={styles.primary}>
              View projects
              <svg aria-hidden width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 4v16m-7-7 7 7 7-7" />
              </svg>
            </a>
            <ResumeButton glass />
            <BookCallButton size="md" />
          </div>
          <p className={styles.status}>
            <span aria-hidden />
            probably deploying something right now
          </p>
        </div>
        <CloudStack />
      </div>
      <a href="#about" aria-label="Scroll to About" className={styles.scroll}>
        <svg aria-hidden width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 3v17m-6-6 6 6 6-6" />
        </svg>
      </a>
    </section>
  );
}
