import initWasm, {
  parse_range,
  parse_version,
  satisfies as satisfies_range,
} from "../../wasm/pkg/js_semver_website_wasm.js";

export function initJsSemver(wasmUrl?: string) {
  return wasmUrl ? initWasm({ module_or_path: wasmUrl }) : initWasm();
}

export function parseRange(input: string): string {
  return parse_range(input);
}

export function parseVersion(input: string): string {
  return parse_version(input);
}

export function satisfies(
  rangeInput: string,
  versionInput: string,
): boolean | null {
  return satisfies_range(rangeInput, versionInput) ?? null;
}
