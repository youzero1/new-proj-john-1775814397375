import styles from './CTA.module.css';

export default function CTA() {
  return (
    <section className={styles.section}>
      <div className={styles.bg}>
        <div className={styles.glow}></div>
      </div>
      <div className={styles.container}>
        <span className={styles.label}>Get Started</span>
        <h2 className={styles.title}>
          Ready to build something
          <span className={styles.gradient}> extraordinary?</span>
        </h2>
        <p className={styles.subtitle}>
          Join over 50,000 developers shipping with Nova today.
          No credit card required. Cancel anytime.
        </p>
        <div className={styles.actions}>
          <a href="#" className={styles.primaryBtn}>
            Start for Free
          </a>
          <a href="#" className={styles.secondaryBtn}>
            Talk to Sales
          </a>
        </div>
        <p className={styles.note}>
          ✓ Free forever plan &nbsp;·&nbsp; ✓ No credit card &nbsp;·&nbsp; ✓ Deploy in minutes
        </p>
      </div>
    </section>
  );
}
