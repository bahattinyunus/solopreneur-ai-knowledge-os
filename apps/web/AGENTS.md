<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `get_connector_setup_url` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Content source
- The site presents the GitHub repo `bahattinyunus/zehra-university`. The catalogue (faculties, departments, module titles, monographs) is generated into `src/data/` by `scripts/generate-catalog.py` from the repo's `assets/curriculum_index.json`; regenerate it instead of editing it by hand. Why: every department must stay in step with the repo.
- Lesson text is not copied into the project: `/oku/$` fetches each Markdown file from raw.githubusercontent.com at request time. Why: ~2,600 files would bloat the bundle and go stale.
- UI copy is Turkish; one dark theme only, tokens in `src/styles.css`.

## Reader state
- Reading progress (finished lessons, saved lessons, last lesson) lives only in the visitor's browser storage through `src/lib/progress.ts`; read it with `useProgress`, never during render from `localStorage`. Why: the site is static on GitHub Pages and has no accounts, and prerendered pages must hydrate without the stored state.
- Lesson section ids come from `src/lib/outline.ts` (the n-th `##` heading is `bolum-n`), shared by the table of contents and the Markdown renderer. Why: both must agree without parsing the lesson twice.

- A route added to the site is also added to `staticPages()` in `vite.config.ts` and checked in `.github/workflows/deploy-pages.yml` of the content repo. Why: GitHub Pages serves only prerendered files.
- The content repo's `apps/web/` keeps its own `package.json` and `bun.lock`; site changes are pushed there through the GitHub connector as commits on `main`, without adding dependencies unless both files are updated together. Why: CI installs with `--frozen-lockfile`.

## GitHub Pages build
- The same code is also deployed as a static site from the content repo's `apps/web/` folder: building with `GITHUB_PAGES_BASE=/<repo>/` (see `vite.config.ts`) skips nitro, prerenders every catalogue page and every lesson (read from disk via `UAOS_CONTENT_DIR`, default the folder above `apps/web/`) into `dist/client`, and writes the app shell to `404.html` for other repo files under `/oku/*`. Why: GitHub Pages has no server and serves the site from a sub-path.
- Never hard-code root-absolute URLs (`href="/…"`, `/favicon.svg`); use `<Link>` or `import.meta.env.BASE_URL`. Read URL search values that change what a prerendered page shows through `useUrlFilter` (`src/lib/static-site.ts`). Why: otherwise links break under the sub-path and filtered URLs fail hydration.

## Research digest
- The per-department literature lists live in the content repo's `assets/research/digest.json` (compiled by `scripts/fetch_research_digest.py`, woven into the departments by `scripts/weave_research_digest.py`); the site reads them only through `scripts/generate-catalog.py` into `src/data/research/`, loaded per faculty. Why: the repo pages and the site must show the same lists, and the data stays out of the main bundle.

## Lesson illustrations
- Lesson pictures live in the content repo under `assets/lessons/` (fetched by `scripts/fetch_lesson_visuals.py`, woven into lessons by `scripts/weave_lesson_visuals.py`); the site only reads their manifest through `scripts/generate-catalog.py` into `src/data/atlas/` and builds every address with `lessonImageUrl`. Why: the Pages build serves them from `gorsel/` next to the site, every other build from the repo, and pictures never enter this project's bundle.

## Assistant
- The assistant (`/yardimci` and the side panel) answers through `POST /api/yardimci`, which runs the model with catalogue look-up tools (`src/lib/assistant.server.ts`) and streams newline-delimited JSON events; model calls go through `@lovable.dev/ai-gateway` on the server only. Why: answers must rest on the lessons and research lists, and the key never reaches the browser.
- GitHub Pages is the only public site: page requests to the published Lovable host are redirected there in `__root.tsx` (`LOVABLE_HOST` → `PAGES_SITE`), and that deployment exists to serve `/api/yardimci` (`ASSISTANT_ENDPOINT`, CORS for the Pages origin only). The Pages copy has no sign-in and keeps the conversation in browser storage; never call auth hooks or `loadSession` when `IS_STATIC_SITE`. Why: the user wants one site on github.io, and Pages serves files only.
- Accounts exist only for the assistant: Lovable Auth for sign-in, and the conversation of a signed-in visitor is kept in the Lovable Cloud table `assistant_messages` through `src/lib/assistant-history.functions.ts`; reading progress stays in the browser. Why: the user chose account-saved chat, and the rest of the site must work without an account.
- The repo's `apps/web/` also needs `.env` (public ids only) and the lockfile whenever dependencies change. Why: the Pages build imports the auth and Cloud clients.


## Glossary and concept cards
- `/sozluk` and `/tekrar` use the existing per-faculty atlas files; a concept is keyed by its illustration file name. Why: the catalogue generator remains the single source, and a concept taught in several departments is listed once.
- Card answers stay in browser storage through `src/lib/review.ts`, separate from reading progress; use `useReview` for hydration-safe reads. Why: Pages has no accounts, and spacing (1, 3, 7, 14, 30 days) is tested in that module.
