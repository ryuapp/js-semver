export const siteUrl = "https://js-semver.ryu.app/";
export const title = "js-semver – npm SemVer parser and range checker in Rust";
export const description =
  "Check whether a package version satisfies an npm range. Compare js-semver results with node-semver and explore Rust parsing benchmarks.";
export const imageUrl = new URL("og.png", siteUrl).href;
export const imageAlt =
  "js-semver – Parser and evaluator for npm’s flavor of Semantic Versioning, compliant with node-semver.";

export const structuredData = JSON.stringify({
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "js-semver",
  url: siteUrl,
  inLanguage: "en",
  description,
  about: {
    "@type": "SoftwareSourceCode",
    name: "js-semver",
    description:
      "A Rust crate for parsing npm versions and evaluating version ranges.",
    programmingLanguage: "Rust",
    codeRepository: "https://github.com/ryuapp/js-semver",
    license: "https://spdx.org/licenses/MIT-0.html",
    url: "https://crates.io/crates/js-semver",
  },
});

export const robots = `User-agent: *
Allow: /

Sitemap: ${new URL("sitemap.xml", siteUrl)}
`;

export const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url><loc>${siteUrl}</loc></url>
</urlset>
`;
