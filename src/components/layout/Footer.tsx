import Link from "next/link";
import { Youtube, Instagram, Twitter } from "lucide-react";
import styles from "./Footer.module.css";

const footerLinks = {
  browse: [
    { href: "/beats", label: "All Beats" },
    { href: "/soundkits", label: "Soundkits" },
    { href: "/free-kit", label: "Free Kit" },
  ],
  info: [
    { href: "/licenses", label: "Licensing Info" },
    { href: "/about", label: "About Me" },
    { href: "/contact", label: "Contact" },
  ],
  legal: [
    { href: "/terms", label: "Terms of Service" },
    { href: "/privacy", label: "Privacy Policy" },
  ],
};

const socialLinks = [
  { href: "https://youtube.com", icon: Youtube, label: "YouTube" },
  { href: "https://instagram.com", icon: Instagram, label: "Instagram" },
  { href: "https://twitter.com", icon: Twitter, label: "Twitter" },
];

export function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.grid}>
          {/* Brand Column */}
          <div className={styles.brandColumn}>
            <Link href="/" className={styles.logo}>
              <span className={styles.logoText}>TDOTLANDERS</span>
              <span className={styles.logoDot}>.</span>
            </Link>
            <p className={styles.tagline}>
              Premium beats for serious artists. Industry-quality production, delivered instantly.
            </p>
            <div className={styles.socialLinks}>
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.socialLink}
                  aria-label={social.label}
                >
                  <social.icon size={20} />
                </a>
              ))}
            </div>
          </div>

          {/* Browse Column */}
          <div className={styles.linkColumn}>
            <h4 className={styles.columnTitle}>Browse</h4>
            <ul className={styles.linkList}>
              {footerLinks.browse.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className={styles.link}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Info Column */}
          <div className={styles.linkColumn}>
            <h4 className={styles.columnTitle}>Info</h4>
            <ul className={styles.linkList}>
              {footerLinks.info.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className={styles.link}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal Column */}
          <div className={styles.linkColumn}>
            <h4 className={styles.columnTitle}>Legal</h4>
            <ul className={styles.linkList}>
              {footerLinks.legal.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className={styles.link}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className={styles.bottomBar}>
          <p className={styles.copyright}>
            © {new Date().getFullYear()} TdotLanders. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
