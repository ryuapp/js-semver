import type { ParseResult, SatisfiesResult } from "../utils/result.tsx";
import { getParseStatus, getSatisfiesStatus } from "../utils/result.tsx";

type RangeStatusDetailProps = {
  result: ParseResult;
};

export function RangeStatusDetail({ result }: RangeStatusDetailProps) {
  const status = getParseStatus(result);
  return <div data-tone={status.tone}>{status.content}</div>;
}

type VersionStatusDetailProps = {
  parseResult: ParseResult;
  satisfiesResult: SatisfiesResult;
};

export function VersionStatusDetail({
  parseResult,
  satisfiesResult,
}: VersionStatusDetailProps) {
  const parseStatus = getParseStatus(parseResult);
  const satisfiesStatus = getSatisfiesStatus(satisfiesResult);

  return (
    <>
      <div data-tone={parseStatus.tone}>{parseStatus.content}</div>
      {satisfiesStatus.content !== null && (
        <div data-tone={satisfiesStatus.tone}>{satisfiesStatus.content}</div>
      )}
    </>
  );
}
