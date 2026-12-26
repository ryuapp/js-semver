import manifest from "../../Cargo.toml";

type BenchEvent = {
  type: "bench";
  name: string;
  median: number;
};

type ResultRow = {
  label: string;
  jsSemverNs: number;
  nodeSemverNs: number;
};

async function runBenchmarks() {
  const output = Bun.spawnSync({
    cmd: [
      "cargo",
      "+nightly",
      "bench",
      "--bench",
      "comparison",
      "--",
      "--format",
      "json",
      "-Z",
      "unstable-options",
    ],
    cwd: import.meta.dir,
    stderr: "inherit",
  });
  if (!output.success) {
    throw new Error(`Benchmarks failed with exit code ${output.exitCode}`);
  }

  const measurements = new Map<string, number>();
  for (const line of output.stdout.toString().split("\n")) {
    try {
      const event = JSON.parse(line) as BenchEvent;
      if (event.type === "bench") measurements.set(event.name, event.median);
    } catch {
      // Cargo emits non-JSON status lines alongside the benchmark events.
    }
  }
  return measurements;
}

const measurements = await runBenchmarks();

function measurement(name: string) {
  const value = measurements.get(name);
  if (value === undefined) throw new Error(`Missing benchmark result: ${name}`);
  return value;
}

const nativeCases = [
  { label: "Parse version", name: "version" },
  { label: "Parse range", name: "range" },
  { label: "Parse + Satisfies", name: "parse_and_satisfies" },
];

const nativeRows: ResultRow[] = nativeCases.map(({ label, name }) => ({
  label,
  jsSemverNs: measurement(`${name}_js_semver`),
  nodeSemverNs: measurement(`${name}_node_semver`),
}));

const result = {
  generatedAt: new Date().toISOString(),
  native: {
    jsSemverVersion: manifest.package.version,
    nodeSemverVersion: "2.2.0",
    rows: nativeRows,
  },
};

const destination = new URL("results.json", import.meta.url);
await Bun.write(destination, `${JSON.stringify(result, null, 2)}\n`);
