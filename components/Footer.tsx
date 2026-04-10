import styles from './Footer.module.css';

const links = {
  Product: ['Features', 'Pricing', 'Changelog', 'Roadmap', 'Status'],
  Developers: ['Documentation', 'API Reference', 'CLI', 'Open Source', 'Community'],
  Company: ['About', 'Blog', 'Careers', 'Press Kit', 'Contact'],
  Legal: ['Privacy Policy', 'Terms of Service', 'Cookie Policy', 'Security'],
};

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.top}>
          <div className={styles.brand}>
            <a href="#" className={styles.logo}>
              <span className={styles.logoIcon}>◈</span>
              Nova
            </a>
            <p className={styles.tagline}>
              The next-generation platform for
              creators and developers.
            </p>
            <div className={styles.socials}>
              <a href="#" className={styles.social} aria-label="Twitter">𝕏</a>
              <a href="#" className={styles.social} aria-label="GitHub">⌥</a>
              <a href="#" className={styles.social} aria-label="Discord">◎</a>
              <a href="#" className={styles.social} aria-label="LinkedIn">in</a>
            </div>
          </div>

          <div className={styles.linksGrid}>
            {Object.entries(links).map(([category, items]) => (
              <div key={category} className={styles.linkGroup}>
                <h4 className={styles.linkCategory}>{category}</h4>
                <ul className={styles.linkList}>
                  {items.map((item) => (
                    <li key={item}>
                      <a href="#" className={styles.link}>{item}</a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className={styles.bottom}>
          <p className={styles.copy}>
            © {new Date().getFullYear()} Nova Technologies, Inc. All rights reserved.
          </p>
          <p className={styles.love}>
            Built with ♥ for developers everywhere
          </p>
        </div>
      </div>
    </footer>
  );
}
