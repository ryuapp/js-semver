import styles from "../app.module.css";
export function SiteFooter() {
  const currentYear = new Date().getUTCFullYear();

  return (
    <footer className={styles.footer}>
      <nav aria-label="Project links">
        <a href="https://github.com/ryuapp/js-semver">GitHub</a>
        <a href="https://crates.io/crates/js-semver">crates.io</a>
        <a href="https://lib.rs/crates/js-semver">lib.rs</a>
        <a href="https://docs.rs/js-semver">docs.rs</a>
      </nav>
      <p>
        &copy; {currentYear} <a href="https://ryu.app">Ryu</a>
      </p>
    </footer>
  );
}
