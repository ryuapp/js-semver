import { hydrateRoot } from "react-dom/client";
import "./styles.css";
import wasmUrl from "../wasm/pkg/js_semver_website_wasm_bg.wasm" with { type: "file" };
import { Playground } from "./playground.tsx";
import { initJsSemver } from "./utils/js-semver.ts";

const root = document.getElementById("playground");
if (!root) throw new Error("Missing playground");

try {
  await initJsSemver(wasmUrl);
  hydrateRoot(
    root,
    <Playground
      search={root.dataset.search ?? ""}
      commitHash={root.dataset.commit}
    />,
  );
} catch (error) {
  console.error(error);
  const message = document.createElement("p");
  message.role = "alert";
  message.textContent =
    "The interactive playground could not load. Reload the page to try again.";
  root.prepend(message);
}
