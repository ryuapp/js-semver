import type { ReactNode } from "react";
import { Check, X } from "lucide-react";

export type InputTone = "default" | "good" | "bad";

export type ParseResult = { canonical: string } | { error: string };

export type SatisfiesResult = {
  rangeCanonical: string;
  versionCanonical: string;
  value: boolean | null;
};

export type StatusResult = {
  tone: "good" | "bad" | "neutral";
  content: ReactNode;
};

export function getTrailingVisual(result: ParseResult) {
  if ("canonical" in result) {
    return <Check aria-hidden="true" size={18} strokeWidth={2.4} />;
  }

  return <X aria-hidden="true" size={18} strokeWidth={2.4} />;
}

export function getInputTone(result: ParseResult): InputTone {
  return "canonical" in result ? "good" : "bad";
}

export function getParseStatus(result: ParseResult): StatusResult {
  if ("error" in result) {
    return {
      tone: "bad",
      content: `Invalid: ${result.error}`,
    };
  }

  return {
    tone: "good",
    content: (
      <>
        Normalizes to <code>{result.canonical}</code>
      </>
    ),
  };
}

export function getSatisfiesStatus(result: SatisfiesResult): StatusResult {
  if (result.value === null) {
    return {
      tone: "neutral",
      content: null,
    };
  }

  return {
    tone: getSatisfiesTone(result.value),
    content: (
      <>
        <code>{result.versionCanonical}</code> {getSatisfiesVerb(result.value)}{" "}
        <code>{result.rangeCanonical}</code>
      </>
    ),
  };
}

export function getCompatTone(allMatch: boolean): "good" | "bad" {
  if (allMatch) {
    return "good";
  }

  return "bad";
}

export function getCompatLabel(allMatch: boolean): string {
  if (allMatch) {
    return "Compatible";
  }

  return "Incompatible";
}

function getSatisfiesTone(satisfies: boolean): StatusResult["tone"] {
  if (satisfies) {
    return "good";
  }

  return "bad";
}

function getSatisfiesVerb(satisfies: boolean): string {
  if (satisfies) {
    return "satisfies";
  }

  return "does not satisfy";
}
