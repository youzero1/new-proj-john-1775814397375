import styles from './HowItWorks.module.css';

const steps = [
  {
    number: '01',
    title: 'Connect Your Repo',
    description: 'Link your GitHub, GitLab, or Bitbucket repository in one click. Nova instantly detects your framework and configures everything automatically.',
  },
  {
    number: '02',
    title: 'Configure & Customize',
    description: "Define your environments, secrets, and build pipelines using Nova's intuitive dashboard or our powerful CLI tool.",
  },
  {
    number: '03',
    title: 'Deploy Globally',
    description: 'Push to main and watch your app go live across 200+ edge locations in seconds. Zero downtime, every time.',
  },
  {
    number: '04',
    title: 'Monitor & Iterate',
    description: 'Track performance metrics, error rates, and user analytics in real time. Use AI insights to continuously improve your product.',
  },
];

export default function HowItWorks() {
  return (
    <section className={styles.section} id="how-it-works">
      <div className={styles.container}>
        <div className={styles.header}>
          <span className={styles.label}>How It Works</span>
          <h2 className={styles.title}>From zero to production in minutes</h2>
          <p className={styles.subtitle}>
            Nova removes all the friction between building and shipping.
          </p>
        </div>
        <div className={styles.steps}>
          {steps.map((step, idx) => (
            <div key={step.number} className={styles.step}>
              <div className={styles.stepLeft}>
                <div className={styles.numWrap}>
                  <span className={styles.num}>{step.number}</span>
                </div>
                {idx < steps.length - 1 && <div className={styles.line}></div>}
              </div>
              <div className={styles.stepContent}>
                <h3 className={styles.stepTitle}>{step.title}</h3>
                <p className={styles.stepDesc}>{step.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
