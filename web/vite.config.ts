// @lovable.dev/vite-tanstack-config already includes the following — do NOT add them manually
// or the app will break with duplicate plugins:
//   - TanStack devtools (dev-only, first), tanstackStart, viteReact, tailwindcss, tsConfigPaths,
//     nitro (build-only using cloudflare as a default target), VITE_* env injection, @ path alias,
//     React/TanStack dedupe, error logger plugins, and sandbox detection (port/host/strictPort).
// Never set ssr.external or resolve.external: the Worker has no runtime module resolution, so
// the build fails. Never add compression (compressPublicAssets, vite-plugin-compression):
// hosting already compresses at the edge.
// You can pass additional config via defineConfig({ vite: { ... }, etc... }) if needed.
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { defineConfig } from "@lovable.dev/vite-tanstack-config";

// GitHub Pages build: set GITHUB_PAGES_BASE (e.g. "/zehra-university/") to get a fully
// static site in dist/client, served from that sub-path. Unset, the build is the normal Lovable one.
const pagesBase = process.env["GITHUB_PAGES_BASE"];
// Read by src/lib/static-site.ts; Vite picks VITE_* up from the environment.
if (pagesBase) process.env["VITE_STATIC_SITE"] = "1";
// In the content repo this project is the web/ folder, so the lessons sit one level up: prerender
// reads them from disk (src/lib/queries.ts) instead of fetching 2,600 files from GitHub.
const contentDir = fileURLToPath(new URL("../", import.meta.url));
if (pagesBase && !process.env["UAOS_CONTENT_DIR"] && existsSync(`${contentDir}assets/curriculum_index.json`)) {
  process.env["UAOS_CONTENT_DIR"] = contentDir;
}

/** Every catalogue page and every lesson, so GitHub Pages answers them with real HTML. */
function staticPages(): { path: string }[] {
  // Stay well below hosting file limits even if the catalogue grows unexpectedly.
  const maxPages = 10_000;
  const dir = new URL("./src/data/faculties/", import.meta.url);
  const paths = ["/", "/bolumler", "/fakulteler", "/monograflar", "/panteon", "/metodoloji", "/rotalar", "/masam", "/atlas", "/arastirma", "/yardimci"];
  for (const file of readdirSync(dir)) {
    if (!file.endsWith(".json")) continue;
    const faculty = file.slice(0, -".json".length);
    paths.push(`/fakulteler/${faculty}`);
    const depts = JSON.parse(readFileSync(new URL(file, dir), "utf8")) as Record<string, [string, string, string][]>;
    for (const [dept, modules] of Object.entries(depts)) {
      paths.push(`/fakulteler/${faculty}/${dept}`);
      for (const [tier, filename] of modules) paths.push(`/oku/${faculty}/${dept}/${tier}/${filename}`);
    }
  }
  // Concept dossiers and the glossary are repo files outside the tier folders.
  const dossiers = JSON.parse(readFileSync(new URL("./src/data/dossiers.json", import.meta.url), "utf8")) as string[];
  for (const dept of dossiers) paths.push(`/oku/${dept}/KAVRAM_DOSYASI.md`);
  if (dossiers.length > 0) paths.push("/oku/KAVRAM_SOZLUGU.md");
  if (paths.length > maxPages) throw new Error(`Static page limit exceeded: ${paths.length} > ${maxPages}`);
  return paths.map((path) => ({ path }));
}

export default defineConfig(
  pagesBase
    ? {
        nitro: false,
        vite: { base: pagesBase },
        tanstackStart: {
          server: { entry: "server" },
          // GitHub Pages answers unknown paths with 404.html, so the bare app shell is written there
          // and the router renders in the browser any repo file that is not a prerendered lesson.
          // maskPath must differ from every entry in `pages`, or the shell is dropped as a duplicate.
          spa: { enabled: true, maskPath: "/oku/kabuk", prerender: { outputPath: "/404" } },
          pages: staticPages(),
          prerender: {
            enabled: true,
            concurrency: 2,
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
