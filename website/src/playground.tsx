import styles from "./playground.module.css";
import { useEffect, useState } from "react";
import { ArrowDown } from "lucide-react";

import { AnnotatedText } from "./components/annotated-text.tsx";
import { CompatCard } from "./components/compat-card.tsx";
import { Input } from "./components/input.tsx";
import {
  RangeStatusDetail,
  VersionStatusDetail,
} from "./components/status-detail.tsx";
import { parseRange, parseVersion, satisfies } from "./utils/js-semver.ts";
import {
  getDefaultRange,
  getDefaultVersion,
  readInputsFromQuery,
  writeInputsToQuery,
} from "./utils/query.ts";
import {
  getInputTone,
  getTrailingVisual,
  type ParseResult,
  type SatisfiesResult,
} from "./utils/result.tsx";

const EXAMPLES = [
  { label: "Caret", range: "^1.2.3", version: "1.5.0" },
  { label: "Tilde", range: "~1.2.3", version: "1.3.0" },
  { label: "Prerelease", range: "^1.0.0-rc.2", version: "1.0.0-rc.3" },
  { label: "Union", range: "^1.0.0 || ^3.0.0", version: "3.2.1" },
];

function parse(parser: (value: string) => string, input: string): ParseResult {
  try {
    return { canonical: parser(input) };
  } catch (error) {
    return {
      error: error instanceof Error ? error.message : "Unable to parse input",
    };
  }
}

type PlaygroundProps = {
  search: string;
  commitHash?: string;
};

export function Playground({ search, commitHash }: PlaygroundProps) {
  const [{ rangeInput, versionInput }, setInputs] = useState(() =>
    readInputsFromQuery(search),
  );

  useEffect(() => {
    const syncInputs = () => setInputs(readInputsFromQuery(location.search));
    // Pages serves the pre-rendered defaults even for shared playground URLs.
    if (location.search !== search) syncInputs();
    addEventListener("popstate", syncInputs);
    return () => removeEventListener("popstate", syncInputs);
  }, [search]);

  function update(rangeInput: string, versionInput: string) {
    setInputs({ rangeInput, versionInput });
    writeInputsToQuery(rangeInput, versionInput);
  }

  const rangeResult = parse(parseRange, rangeInput);
  const versionResult = parse(parseVersion, versionInput);
  const satisfiesResult: SatisfiesResult =
    "canonical" in rangeResult && "canonical" in versionResult
      ? {
          rangeCanonical: rangeResult.canonical,
          versionCanonical: versionResult.canonical,
          value: satisfies(rangeInput, versionInput),
        }
      : { rangeCanonical: "", versionCanonical: "", value: null };

  return (
    <>
      <div className={styles.heading}>
        <h2>Playground</h2>
        {commitHash && (
          <a
            className={styles.commit}
            href={`https://github.com/ryuapp/js-semver/commit/${commitHash}`}
          >
            {commitHash.slice(0, 7)}
          </a>
        )}
      </div>
      <p className={styles.description}>
        Check whether a package version satisfies an npm range. For example,{" "}
        <code>^1.2.3</code> includes <code>1.5.0</code> but excludes{" "}
        <code>2.0.0</code>.
      </p>
      <div className={styles.examples} role="group" aria-label="Try an example">
        <span>
          <AnnotatedText>TRY IT</AnnotatedText>
        </span>
        {EXAMPLES.map((example) => (
          <button
            key={example.label}
            type="button"
            onClick={() => update(example.range, example.version)}
          >
            {example.label}
          </button>
        ))}
      </div>
      <section
        className={styles.fields}
        aria-label="Semver playground"
        data-nosnippet=""
      >
        <Input
          id="range"
          label="Range"
          value={rangeInput}
          onValueChange={(value) => update(value, versionInput)}
          placeholder={getDefaultRange()}
          tone={getInputTone(rangeResult)}
          trailingVisual={getTrailingVisual(rangeResult)}
          detail={<RangeStatusDetail result={rangeResult} />}
        />
        <div className={styles.divider} aria-hidden="true">
          <ArrowDown size={16} />
          <span>compare against</span>
        </div>
        <Input
          id="version"
          label="Version"
          value={versionInput}
          onValueChange={(value) => update(rangeInput, value)}
          placeholder={getDefaultVersion()}
          tone={getInputTone(versionResult)}
          trailingVisual={getTrailingVisual(versionResult)}
          detail={
            <VersionStatusDetail
              parseResult={versionResult}
              satisfiesResult={satisfiesResult}
            />
          }
        />
        <CompatCard
          rangeInput={rangeInput}
          versionInput={versionInput}
          rangeResult={rangeResult}
          versionResult={versionResult}
          satisfiesResult={satisfiesResult}
          commitHash={commitHash}
        />
      </section>
    </>
  );
}
