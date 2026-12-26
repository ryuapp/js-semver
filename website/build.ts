import { rm } from "node:fs/promises";
import { basename } from "node:path";
import { renderOgImage } from "./src/og-image.ts";
import { robots, sitemap } from "./src/seo.ts";
import { initJsSemver } from "./src/utils/js-semver.ts";
import { renderNotFound, renderPage, type Assets } from "./src/render.tsx";

export async function buildSite(development = false) {
  const [{ outputs }, image] = await Promise.all([
    Bun.build({
      entrypoints: ["src/main.tsx"],
      target: "browser",
      reactCompiler: true,
      development,
      minify: !development,
      naming: "[name]-[hash].[ext]",
      publicPath: "/assets/",
    }),
    renderOgImage(),
    initJsSemver(),
  ]);

  const files = new Map<string, Blob>();
  for (const output of outputs) {
    files.set("/assets/" + basename(output.path), output);
  }
  function asset(extension: string) {
    const path = files.keys().find((key) => key.endsWith(extension));
    if (!path) throw new Error(`Missing ${extension} bundle`);
    return path;
  }
  const assets: Assets = {
    script: asset(".js"),
    stylesheet: asset(".css"),
    wasm: asset(".wasm"),
  };
  files.set("/og.png", new Blob([image], { type: "image/png" }));
  files.set(
    "/robots.txt",
    new Blob([robots], { type: "text/plain; charset=utf-8" }),
  );
  files.set(
    "/sitemap.xml",
    new Blob([sitemap], { type: "application/xml; charset=utf-8" }),
  );
  for (const name of ["favicon.svg", "vite-plus.svg", "graffitty.webp"]) {
    files.set(`/assets/${name}`, Bun.file(`assets/${name}`));
  }
  return { assets, files };
}

if (import.meta.main) {
  const { assets, files } = await buildSite();
  const index = renderPage(assets);
  const notFound = renderNotFound(assets);
  const dist = new URL("./dist/", import.meta.url);
  await rm(dist, { recursive: true, force: true });
  await Promise.all([
    Bun.write(new URL("index.html", dist), index),
    Bun.write(new URL("404.html", dist), notFound),
    ...Array.from(files, ([path, file]) =>
      Bun.write(new URL(path.slice(1), dist), file),
    ),
  ]);
  console.log("Built website in dist/");
}
