'use client';

import { useState } from 'react';
import styles from './Pricing.module.css';

const plans = [
  {
    name: 'Starter',
    monthlyPrice: 0,
    yearlyPrice: 0,
    description: 'Perfect for side projects and personal use.',
    features: [
      '3 projects',
      '100GB bandwidth/mo',
      '1 team member',
      'Community support',
      'Basic analytics',
      'Shared compute',
    ],
    cta: 'Start for Free',
    highlight: false,
  },
  {
    name: 'Pro',
    monthlyPrice: 29,
    yearlyPrice: 19,
    description: 'For growing teams that need more power and flexibility.',
    features: [
      'Unlimited projects',
      '1TB bandwidth/mo',
      '10 team members',
      'Priority support',
      'Advanced analytics',
      'Dedicated compute',
      'Custom domains',
      'AI workflows',
    ],
    cta: 'Start Free Trial',
    highlight: true,
  },
  {
    name: 'Enterprise',
    monthlyPrice: 99,
    yearlyPrice: 79,
    description: 'For large teams with enterprise-grade requirements.',
    features: [
      'Unlimited everything',
      'Unlimited bandwidth',
      'Unlimited members',
      'Dedicated SLA',
      'Custom analytics',
      'Bare metal compute',
      'SSO & SAML',
      'Audit logs',
      'Custom contracts',
    ],
    cta: 'Contact Sales',
    highlight: false,
  },
];

export default function Pricing() {
  const [yearly, setYearly] = useState(false);

  return (
    <section className={styles.section} id="pricing">
      <div className={styles.container}>
        <div className={styles.header}>
          <span className={styles.label}>Pricing</span>
          <h2 className={styles.title}>Simple, transparent pricing</h2>
          <p className={styles.subtitle}>
            No hidden fees. No surprises. Cancel anytime.
          </p>
          <div className={styles.toggle}>
            <span className={!yearly ? styles.toggleActive : styles.toggleInactive}>Monthly</span>
            <button
              className={`${styles.toggleBtn} ${yearly ? styles.toggleBtnOn : ''}`}
              onClick={() => setYearly(!yearly)}
              aria-label="Toggle billing period"
            >
              <span className={styles.toggleThumb}></span>
            </button>
            <span className={yearly ? styles.toggleActive : styles.toggleInactive}>
              Yearly
              <span className={styles.saveBadge}>Save 35%</span>
            </span>
          </div>
        </div>

        <div className={styles.grid}>
          {plans.map((plan) => (
            <div key={plan.name} className={`${styles.card} ${plan.highlight ? styles.highlighted : ''}`}>
              {plan.highlight && <div className={styles.popularBadge}>Most Popular</div>}
              <div className={styles.planName}>{plan.name}</div>
              <div className={styles.price}>
                <span className={styles.currency}>$</span>
                <span className={styles.amount}>{yearly ? plan.yearlyPrice : plan.monthlyPrice}</span>
                <span className={styles.period}>/mo</span>
              </div>
              <p className={styles.planDesc}>{plan.description}</p>
              <a href="#" className={`${styles.planBtn} ${plan.highlight ? styles.planBtnPrimary : ''}`}>
                {plan.cta}
              </a>
              <ul className={styles.features}>
                {plan.features.map((f) => (
                  <li key={f} className={styles.feature}>
                    <span className={styles.check}>✓</span>
                    {f}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
