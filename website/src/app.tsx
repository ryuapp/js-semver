import styles from "./app.module.css";
import { BenchmarkSection } from "./components/benchmark-section.tsx";
import { GitHubLogo } from "./components/github-logo.tsx";
import { SiteFooter } from "./components/site-footer.tsx";
import { Playground } from "./playground.tsx";

function UsedBy() {
  return (
    <section
      className={styles.usedBy}
      id="used-by"
      aria-labelledby="used-by-heading"
    >
      <h2 id="used-by-heading">Used by</h2>
      <div className={styles.logos}>
        <a
          href="https://viteplus.dev/"
          title="Vite+ uses js-semver to find matching Node.js versions."
        >
          <img
            src="/assets/vite-plus.svg"
            alt="Vite+"
            width={103}
            height={15}
          />
        </a>
        <a
          href="https://github.com/graffitty/graffitty"
          title="Graffitty uses js-semver to check 3D world compatibility."
        >
          <img
            src="/assets/graffitty.webp"
            alt="Graffitty"
            width={900}
            height={364}
            fetchPriority="low"
          />
        </a>
      </div>
    </section>
  );
}

export function App({ search }: { search: string }) {
  const commitHash = Bun.env.COMMIT_HASH;
  return (
    <main className={styles.page}>
      <header className={styles.header}>
        <h1>js-semver</h1>
        <a className={styles.github} href="https://github.com/ryuapp/js-semver">
          <GitHubLogo />
          GitHub
        </a>
      </header>
      <p className={styles.intro}>
        js-semver is a <a href="https://docs.rs/js-semver">Rust crate</a> for
        parsing npm versions and checking version ranges. It follows the
        Semantic Versioning rules of{" "}
        <a href="https://github.com/npm/node-semver">node-semver</a> and has no
        dependencies by default.
      </p>
      <UsedBy />
      <div id="playground" data-search={search} data-commit={commitHash}>
        <Playground search={search} commitHash={commitHash} />
      </div>
      <BenchmarkSection />
      <SiteFooter />
    </main>
  );
}
