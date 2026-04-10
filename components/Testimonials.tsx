import styles from './Testimonials.module.css';

const testimonials = [
  {
    name: 'Sarah Chen',
    role: 'CTO at Streamline',
    avatar: 'SC',
    text: 'Nova transformed how our team ships features. We went from weekly deploys to shipping dozens of times per day. The AI workflows are genuinely mind-blowing.',
    rating: 5,
  },
  {
    name: 'Marcus Rivera',
    role: 'Lead Engineer at Orbit',
    avatar: 'MR',
    text: 'I was skeptical at first, but the 10-minute onboarding really is that fast. Our monolith is now fully deployed on Nova and the performance gains are incredible.',
    rating: 5,
  },
  {
    name: 'Priya Kapoor',
    role: 'Founder at Nexus Labs',
    avatar: 'PK',
    text: 'As a solo founder, Nova is like having a full DevOps team. The auto-scaling saved us during our Product Hunt launch — zero issues under 10x normal traffic.',
    rating: 5,
  },
  {
    name: 'Tom Watts',
    role: 'VP Engineering at Luma',
    avatar: 'TW',
    text: "The observability tooling alone is worth the price. We caught a critical memory leak in production within minutes thanks to Nova's real-time alerts.",
    rating: 5,
  },
  {
    name: 'Amara Johnson',
    role: 'DevOps Lead at Pulse',
    avatar: 'AJ',
    text: 'Migrated 40+ microservices to Nova in a weekend. The DX is exceptional and the team has been incredibly responsive. Best infra decision we ever made.',
    rating: 5,
  },
  {
    name: 'Kenji Tanaka',
    role: 'Staff Engineer at Apex',
    avatar: 'KT',
    text: 'The edge network performance is legitimately world-class. Our TTFB dropped from 400ms to under 30ms globally. Users noticed immediately.',
    rating: 5,
  },
];

export default function Testimonials() {
  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <div className={styles.header}>
          <span className={styles.label}>Testimonials</span>
          <h2 className={styles.title}>Loved by engineering teams</h2>
          <p className={styles.subtitle}>
            Join thousands of developers who ship with confidence every day.
          </p>
        </div>
        <div className={styles.grid}>
          {testimonials.map((t) => (
            <div key={t.name} className={styles.card}>
              <div className={styles.stars}>
                {'★'.repeat(t.rating)}
              </div>
              <p className={styles.text}>&ldquo;{t.text}&rdquo;</p>
              <div className={styles.author}>
                <div className={styles.avatar}>{t.avatar}</div>
                <div>
                  <div className={styles.name}>{t.name}</div>
                  <div className={styles.role}>{t.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
