import styles from "./Footer.module.css";

const links = [
  "Audio Description",
  "Help Center",
  "Gift Cards",
  "Media Center",
  "Investor Relations",
  "Jobs",
  "Terms of Use",
  "Privacy",
  "Legal Notices",
  "Cookie Preferences",
  "Corporate Information",
  "Contact Us",
];

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <p>Questions? Call 1-800-123-4567</p>
      <div className={styles.links}>
        {links.map((link) => (
          <a key={link} href="#footer">
            {link}
          </a>
        ))}
      </div>
      <p className={styles.copy}>Netflix clone for Evangadi learning.</p>
    </footer>
  );
}
