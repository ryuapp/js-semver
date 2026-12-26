import styles from "./app.module.css";
import { SiteFooter } from "./components/site-footer.tsx";

export function NotFound() {
  return (
    <main className={styles.page}>
      <section className={styles.notFound}>
        <h1>404</h1>
        <p>The page you requested could not be found.</p>
        <a href="/">Back to playground</a>
      </section>

      <SiteFooter />
    </main>
  );
}
