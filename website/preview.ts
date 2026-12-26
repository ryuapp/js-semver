const routes: Record<string, Response> = {
  "/": new Response(Bun.file("dist/index.html")),
  "/index.html": new Response(Bun.file("dist/index.html")),
  "/og.png": new Response(Bun.file("dist/og.png")),
  "/robots.txt": new Response(Bun.file("dist/robots.txt")),
  "/sitemap.xml": new Response(Bun.file("dist/sitemap.xml")),
};
for (const name of new Bun.Glob("*").scanSync("dist/assets")) {
  routes["/assets/" + name] = new Response(Bun.file("dist/assets/" + name));
}

const server = Bun.serve({
  hostname: "localhost",
  port: Bun.env.PORT ?? 4173,
  routes,
  fetch: () => new Response(Bun.file("dist/404.html"), { status: 404 }),
});
console.log(`Previewing dist/ at ${server.url}`);
