// @lovable.dev/vite-tanstack-config already includes the following — do NOT add them manually
// or the app will break with duplicate plugins:
//   - TanStack devtools (dev-only, first), tanstackStart, viteReact, tailwindcss, tsConfigPaths,
//     nitro (build-only using cloudflare as a default target), VITE_* env injection, @ path alias,
//     React/TanStack dedupe, error logger plugins, and sandbox detection (port/host/strictPort).
// Never set ssr.external or resolve.external: the Worker has no runtime module resolution, so
// the build fails. Never add compression (compressPublicAssets, vite-plugin-compression):
// hosting already compresses at the edge.
// You can pass additional config via defineConfig({ vite: { ... }, etc... }) if needed.
import { readFileSync, readdirSync } from "node:fs";
import { defineConfig } from "@lovable.dev/vite-tanstack-config";

// GitHub Pages build: set GITHUB_PAGES_BASE (e.g. "/solopreneur-ai-knowledge-os/") to get a fully
// static site in dist/client, served from that sub-path. Unset, the build is the normal Lovable one.
const pagesBase = process.env["GITHUB_PAGES_BASE"];
// Read by src/lib/static-site.ts; Vite picks VITE_* up from the environment.
if (pagesBase) process.env["VITE_STATIC_SITE"] = "1";

/** Every catalogue page, so GitHub Pages answers them with real HTML; lessons use the SPA shell. */
function staticPages(): { path: string }[] {
  const dir = new URL("./src/data/faculties/", import.meta.url);
  const paths = ["/", "/fakulteler", "/monograflar", "/panteon", "/metodoloji"];
  for (const file of readdirSync(dir)) {
    if (!file.endsWith(".json")) continue;
    const faculty = file.slice(0, -".json".length);
    paths.push(`/fakulteler/${faculty}`);
    const depts = JSON.parse(readFileSync(new URL(file, dir), "utf8")) as Record<string, unknown>;
    for (const dept of Object.keys(depts)) paths.push(`/fakulteler/${faculty}/${dept}`);
  }
  return paths.map((path) => ({ path }));
}

export default defineConfig(
  pagesBase
    ? {
        nitro: false,
        vite: { base: pagesBase },
        tanstackStart: {
          server: { entry: "server" },
          // Lessons (/oku/…) are not prerendered: GitHub Pages answers unknown paths with 404.html,
          // so the bare app shell is written there and the router renders the lesson in the browser.
          // maskPath must differ from every entry in `pages`, or the shell is dropped as a duplicate.
          spa: { enabled: true, maskPath: "/oku/kabuk", prerender: { outputPath: "/404" } },
          pages: staticPages(),
          prerender: {
            enabled: true,
            autoStaticPathsDiscovery: false,
            crawlLinks: false,
            failOnError: true,
          },
        },
      }
    : {
        tanstackStart: {
          // Redirect TanStack Start's bundled server entry to src/server.ts (our SSR error wrapper).
          // nitro/vite builds from this
          server: { entry: "server" },
        },
      },
);
