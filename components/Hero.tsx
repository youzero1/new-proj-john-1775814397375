import styles from './Hero.module.css';

export default function Hero() {
  return (
    <section className={styles.hero}>
      <div className={styles.bg}>
        <div className={styles.glow1}></div>
        <div className={styles.glow2}></div>
        <div className={styles.grid}></div>
      </div>
      <div className={styles.container}>
        <div className={styles.badge}>
          <span className={styles.badgeDot}></span>
          Now in Public Beta — Join 50,000+ creators
        </div>
        <h1 className={styles.headline}>
          Build, Launch &amp; Scale<br />
          <span className={styles.gradient}>Without Limits</span>
        </h1>
        <p className={styles.sub}>
          Nova gives you the tools, infrastructure, and AI-powered workflows
          to go from idea to production in record time.
        </p>
        <div className={styles.actions}>
          <a href="#" className={styles.primaryBtn}>
            Start for Free
            <span className={styles.btnArrow}>→</span>
          </a>
          <a href="#how-it-works" className={styles.secondaryBtn}>
            <span className={styles.playIcon}>▶</span>
            Watch Demo
          </a>
        </div>
        <div className={styles.stats}>
          <div className={styles.stat}>
            <span className={styles.statNum}>50K+</span>
            <span className={styles.statLabel}>Active Users</span>
          </div>
          <div className={styles.divider}></div>
          <div className={styles.stat}>
            <span className={styles.statNum}>99.9%</span>
            <span className={styles.statLabel}>Uptime SLA</span>
          </div>
          <div className={styles.divider}></div>
          <div className={styles.stat}>
            <span className={styles.statNum}>10x</span>
            <span className={styles.statLabel}>Faster Deploy</span>
          </div>
          <div className={styles.divider}></div>
          <div className={styles.stat}>
            <span className={styles.statNum}>4.9★</span>
            <span className={styles.statLabel}>User Rating</span>
          </div>
        </div>
      </div>

      <div className={styles.heroVisual}>
        <div className={styles.card}>
          <div className={styles.cardHeader}>
            <div className={styles.dots}>
              <span className={styles.dot} style={{background:'#ff5f57'}}></span>
              <span className={styles.dot} style={{background:'#febc2e'}}></span>
              <span className={styles.dot} style={{background:'#28c840'}}></span>
            </div>
            <span className={styles.cardTitle}>nova.config.ts</span>
          </div>
          <div className={styles.code}>
            <div className={styles.codeLine}><span className={styles.kw}>import</span> <span className={styles.fn}>Nova</span> <span className={styles.kw}>from</span> <span className={styles.str}>&apos;nova&apos;</span></div>
            <div className={styles.codeLine}>&nbsp;</div>
            <div className={styles.codeLine}><span className={styles.kw}>export default</span> <span className={styles.fn}>Nova</span>({'{'}</div>
            <div className={styles.codeLine}>&nbsp;&nbsp;<span className={styles.prop}>deploy</span>: <span className={styles.str}>&apos;edge&apos;</span>,</div>
            <div className={styles.codeLine}>&nbsp;&nbsp;<span className={styles.prop}>ai</span>: {'{'} <span className={styles.prop}>enabled</span>: <span className={styles.bool}>true</span> {'}'},</div>
            <div className={styles.codeLine}>&nbsp;&nbsp;<span className={styles.prop}>scale</span>: <span className={styles.str}>&apos;auto&apos;</span>,</div>
            <div className={styles.codeLine}>{'}'})</div>
          </div>
          <div className={styles.cardFooter}>
            <span className={styles.status}>
              <span className={styles.statusDot}></span>
              Deployed in 1.2s
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
