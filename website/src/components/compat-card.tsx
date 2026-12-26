import { Hexagon } from "lucide-react";
import semver from "semver";

import { buildCompatIssueUrl } from "../utils/issues.ts";
import {
  getCompatLabel,
  getCompatTone,
  type ParseResult,
  type SatisfiesResult,
} from "../utils/result.tsx";
import { ResultCard } from "./result-card.tsx";

type CompatCardProps = {
  rangeInput: string;
  versionInput: string;
  rangeResult: ParseResult;
  versionResult: ParseResult;
  satisfiesResult: SatisfiesResult;
  commitHash?: string;
};

export function CompatCard({
  rangeInput,
  versionInput,
  rangeResult,
  versionResult,
  satisfiesResult,
  commitHash,
}: CompatCardProps) {
  const nodeRangeOk = semver.validRange(rangeInput) !== null;
  const nodeVersionOk = semver.valid(versionInput) !== null;
  const nodeSatisfies =
    nodeRangeOk && nodeVersionOk
      ? semver.satisfies(versionInput, rangeInput)
      : null;
  const allMatch =
    "canonical" in rangeResult === nodeRangeOk &&
    "canonical" in versionResult === nodeVersionOk &&
    satisfiesResult.value === nodeSatisfies;

  return (
    <ResultCard
      title="node-semver compatibility"
      tone={getCompatTone(allMatch)}
      label={getCompatLabel(allMatch)}
      detail={
        allMatch
          ? "The result follows node-semver parsing and range semantics."
          : getIssueDetail(
              buildCompatIssueUrl(rangeInput, versionInput, commitHash),
            )
      }
      icon={<Hexagon aria-hidden="true" size={16} strokeWidth={2} />}
    />
  );
}

function getIssueDetail(issueUrl: string) {
  return (
    <>
      This result differs from node-semver. Report the difference on{" "}
      <a href={issueUrl}>GitHub Issues</a>.
    </>
  );
}
