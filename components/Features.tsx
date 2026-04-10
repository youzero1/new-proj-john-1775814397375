import styles from './Features.module.css';

const features = [
  {
    icon: '⚡',
    title: 'Lightning Fast Deploy',
    description: 'Push code and go live in seconds. Our edge network spans 200+ locations worldwide for ultra-low latency.',
    tag: 'Infrastructure',
  },
  {
    icon: '🤖',
    title: 'AI-Powered Workflows',
    description: 'Automate repetitive tasks with intelligent AI agents. Let Nova handle testing, optimization, and deployments.',
    tag: 'AI & Automation',
  },
  {
    icon: '🔒',
    title: 'Enterprise Security',
    description: 'SOC 2 Type II certified with end-to-end encryption, SSO, and fine-grained role-based access controls.',
    tag: 'Security',
  },
  {
    icon: '📊',
    title: 'Real-Time Analytics',
    description: 'Monitor performance, track user behavior, and gain insights with our powerful built-in analytics dashboard.',
    tag: 'Observability',
  },
  {
    icon: '🔗',
    title: '200+ Integrations',
    description: 'Connect your favorite tools seamlessly. GitHub, Slack, Jira, Datadog, and hundreds more — all built-in.',
    tag: 'Integrations',
  },
  {
    icon: '🌍',
    title: 'Global Scale',
    description: 'Auto-scale from zero to millions of users without touching a config. Pay only for what you actually use.',
    tag: 'Scalability',
  },
];

export default function Features() {
  return (
    <section className={styles.section} id="features">
      <div className={styles.container}>
        <div className={styles.header}>
          <span className={styles.label}>Features</span>
          <h2 className={styles.title}>Everything you need to ship</h2>
          <p className={styles.subtitle}>
            A complete platform from development to production,
            built for teams that move fast.
          </p>
        </div>
        <div className={styles.grid}>
          {features.map((f) => (
            <div key={f.title} className={styles.card}>
              <div className={styles.iconWrap}>
                <span className={styles.icon}>{f.icon}</span>
              </div>
              <span className={styles.tag}>{f.tag}</span>
              <h3 className={styles.cardTitle}>{f.title}</h3>
              <p className={styles.cardDesc}>{f.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
