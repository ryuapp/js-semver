import { buildSite } from "./build.ts";
import { renderNotFound, renderPage } from "./src/render.tsx";

export async function serve(port: number | string, development = false) {
  const { assets, files } = await buildSite(development);
  const notFound = renderNotFound(assets);
  const routes: Record<string, Response> = {};
  for (const [path, file] of files) {
    routes[path] = new Response(file, {
      headers: { "Content-Type": file.type },
    });
  }
  return Bun.serve({
    development,
    hostname: Bun.env.HOST ?? "localhost",
    port,
    routes,
    fetch(request) {
      const { pathname, search } = new URL(request.url);
      const home = pathname === "/" || pathname === "/index.html";
      return new Response(home ? renderPage(assets, search) : notFound, {
        status: home ? 200 : 404,
        headers: { "Content-Type": "text/html; charset=utf-8" },
      });
    },
  });
}

if (import.meta.main) {
  const server = await serve(
    Bun.env.PORT ?? 3000,
    Bun.env.NODE_ENV !== "production",
  );
  console.log(`Serving js-semver at ${server.url}`);
}
