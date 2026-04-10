'use client';

import { useState } from 'react';
import styles from './FAQ.module.css';

const faqs = [
  {
    q: 'How long does it take to get set up?',
    a: 'Most developers are fully deployed in under 10 minutes. Our guided onboarding walks you through connecting your repo, configuring environments, and triggering your first deploy.',
  },
  {
    q: 'Can I migrate from my existing provider?',
    a: 'Absolutely. We offer one-click migration from Vercel, Heroku, AWS Amplify, and Netlify. Our migration wizard handles DNS, environment variables, and CI/CD pipelines automatically.',
  },
  {
    q: 'What frameworks does Nova support?',
    a: 'Nova supports all major frameworks including Next.js, Nuxt, SvelteKit, Remix, Astro, Django, Rails, Express, and any Dockerfile-based application. If it runs in a container, it runs on Nova.',
  },
  {
    q: 'Is there a free tier available?',
    a: 'Yes! Our Starter plan is completely free and includes 3 projects, 100GB bandwidth, and access to core features. No credit card required to start.',
  },
  {
    q: 'How does auto-scaling work?',
    a: 'Nova monitors your traffic in real time and automatically provisions additional compute capacity within milliseconds of detecting a surge. Scale-down happens gradually to avoid cold-start latency.',
  },
  {
    q: 'What are the SLA guarantees?',
    a: 'Pro and Enterprise plans include a 99.9% uptime SLA backed by financial compensation. Enterprise plans can negotiate custom SLAs up to 99.99% with dedicated infrastructure.',
  },
  {
    q: 'How is data secured?',
    a: 'All data is encrypted in transit (TLS 1.3) and at rest (AES-256). We are SOC 2 Type II certified and GDPR compliant. Enterprise customers get dedicated tenancy options.',
  },
];

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section className={styles.section} id="faq">
      <div className={styles.container}>
        <div className={styles.header}>
          <span className={styles.label}>FAQ</span>
          <h2 className={styles.title}>Frequently asked questions</h2>
          <p className={styles.subtitle}>
            Can&apos;t find the answer you&apos;re looking for? Reach out to our support team.
          </p>
        </div>
        <div className={styles.list}>
          {faqs.map((faq, idx) => (
            <div key={idx} className={`${styles.item} ${open === idx ? styles.itemOpen : ''}`}>
              <button
                className={styles.question}
                onClick={() => setOpen(open === idx ? null : idx)}
              >
                <span>{faq.q}</span>
                <span className={`${styles.chevron} ${open === idx ? styles.chevronOpen : ''}`}>
                  ›
                </span>
              </button>
              <div className={`${styles.answer} ${open === idx ? styles.answerOpen : ''}`}>
                <p>{faq.a}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
