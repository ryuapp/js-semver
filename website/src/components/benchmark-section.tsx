import styles from "./benchmark-section.module.css";
import benchmarkData from "../../benchmarks/results.json" with { type: "json" };

type BenchmarkRow = (typeof benchmarkData.native.rows)[number];

const numberFormatter = new Intl.NumberFormat("en-US", {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

function formatDuration(nanoseconds: number) {
  if (nanoseconds >= 10_000) {
    return `${numberFormatter.format(nanoseconds / 1_000)} µs`;
  }
  return `${numberFormatter.format(nanoseconds)} ns`;
}

function BenchmarkBars({ rows }: { rows: BenchmarkRow[] }) {
  return (
    <div className={styles.chart}>
      {rows.map((row) => {
        const maximum = Math.max(row.jsSemverNs, row.nodeSemverNs);
        const jsSemverWidth = Math.max((row.jsSemverNs / maximum) * 100, 2);
        const nodeSemverWidth = Math.max((row.nodeSemverNs / maximum) * 100, 2);

        return (
          <div className={styles.row} key={row.label}>
            <h3>{row.label}</h3>
            <div className={styles.series}>
              <span>js-semver</span>
              <div className={styles.track}>
                <div style={{ width: `${jsSemverWidth}%` }} />
              </div>
              <span>{formatDuration(row.jsSemverNs)}</span>
            </div>
            <div className={styles.series}>
              <span>node-semver</span>
              <div className={styles.track}>
                <div style={{ width: `${nodeSemverWidth}%` }} />
              </div>
              <span>{formatDuration(row.nodeSemverNs)}</span>
            </div>
          </div>
        );
      })}
    </div>
  );
}

export function BenchmarkSection() {
  return (
    <section
      className={styles.benchmarks}
      id="benchmarks"
      aria-labelledby="benchmarks-heading"
    >
      <h2 id="benchmarks-heading">Benchmarks</h2>
      <p className={styles.description}>
        Compare how long the js-semver and node-semver Rust crates take to parse
        versions, parse ranges, and check whether a version satisfies a range.
      </p>

      <p className={styles.versions}>
        <a href="https://crates.io/crates/js-semver">
          js-semver {benchmarkData.native.jsSemverVersion}
        </a>{" "}
        vs{" "}
        <a href="https://crates.io/crates/node-semver">
          node-semver crate {benchmarkData.native.nodeSemverVersion}
        </a>
      </p>
      <BenchmarkBars rows={benchmarkData.native.rows} />
      <p className={styles.source}>
        Last updated: {benchmarkData.generatedAt.slice(0, 10)} · Source:{" "}
        <a href="https://github.com/ryuapp/js-semver/blob/main/website/benchmarks/benches/comparison.rs">
          comparison.rs
        </a>
      </p>
    </section>
  );
}
