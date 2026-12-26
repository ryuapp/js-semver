import { renderToString } from "react-dom/server";
import { NotFound } from "./404.tsx";
import { App } from "./app.tsx";
import {
  description,
  imageAlt,
  imageUrl,
  siteUrl,
  structuredData,
  title,
} from "./seo.ts";

export type Assets = { script: string; stylesheet: string; wasm: string };

export function renderPage(assets: Assets, search = "") {
  return renderDocument(assets, search);
}

export function renderNotFound(assets: Assets) {
  return renderDocument(assets, null);
}

function renderDocument(
  { stylesheet, script, wasm }: Assets,
  search: string | null,
) {
  const notFound = search === null;
  return (
    "<!doctype html>" +
    renderToString(
      <html lang="en">
        <head>
          <meta charSet="utf-8" />
          <meta name="viewport" content="width=device-width, initial-scale=1" />
          <title>{notFound ? "Page not found – js-semver" : title}</title>
          <link rel="icon" type="image/svg+xml" href="/assets/favicon.svg" />
          <link rel="stylesheet" href={stylesheet} />
          {notFound ? (
            <meta name="robots" content="noindex" />
          ) : (
            <>
              <link
                rel="preload"
                href={wasm}
                as="fetch"
                type="application/wasm"
                crossOrigin="anonymous"
              />
              <link rel="canonical" href={siteUrl} />
              <meta name="description" content={description} />
              <meta name="robots" content="max-image-preview:large" />
              <meta property="og:type" content="website" />
              <meta property="og:site_name" content="js-semver" />
              <meta property="og:title" content={title} />
              <meta property="og:description" content={description} />
              <meta property="og:url" content={siteUrl} />
              <meta property="og:image" content={imageUrl} />
              <meta property="og:image:type" content="image/png" />
              <meta property="og:image:width" content="1200" />
              <meta property="og:image:height" content="630" />
              <meta property="og:image:alt" content={imageAlt} />
              <meta name="twitter:card" content="summary_large_image" />
              <meta name="twitter:url" content={siteUrl} />
              <meta name="twitter:title" content={title} />
              <meta name="twitter:description" content={description} />
              <meta name="twitter:image" content={imageUrl} />
              <meta name="twitter:image:alt" content={imageAlt} />
              <script type="application/ld+json">{structuredData}</script>
            </>
          )}
        </head>
        <body>
          {notFound ? <NotFound /> : <App search={search} />}
          {!notFound && <script type="module" src={script} />}
        </body>
      </html>,
    )
  );
}
