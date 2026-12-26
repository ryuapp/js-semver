import { render } from "takumi-js";

export function renderOgImage() {
  return render(
    `
      <div style="width: 100%; height: 100%; display: flex; flex-direction: column; justify-content: space-between; padding: 72px; background: #ffffff; color: #171717; font-family: sans-serif;">
        <div style="font-size: 32px; font-weight: 700; letter-spacing: -0.04em;">js-semver</div>
        <div style="display: flex; flex-direction: column; gap: 24px;">
          <div style="font-size: 58px; font-weight: 700; line-height: 1.08; letter-spacing: -0.045em;">Parser and evaluator for npm's flavor of Semantic Versioning, compliant with node-semver.</div>
        </div>
      </div>
    `,
    { width: 1200, height: 630 },
  );
}
