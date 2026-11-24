# ItchyPetBeta

Discovery and planning for a responsive Svelte/TypeScript/DaisyUI rewrite of [Veterinary Dermatology Center](https://itchypetvet.com/), targeting static Cloudflare Pages hosting.

- [Rewrite plan](docs/PLAN.md) — confirmed requirements, architecture, editing, analytics and implementation sequence.
- [Discovery](docs/DISCOVERY.md) — feature surfaces, integrations, discrepancies and coverage limits.
- [Brand](docs/BRAND.md) — observed palette/fonts and proposed accessible theme mapping.
- [Route inventory](docs/ROUTE-INVENTORY.md) — every captured public URL and source archive.
- [Image catalog](discovery/2026-11-16/asset-gallery.html) — open locally to browse recovered images.
- [Asset manifest](discovery/2026-11-16/assets.csv) — URLs, local paths, dimensions, hashes and capture status.
- [Coding standards](docs/CODING-STANDARDS.md), [agent instructions](AGENTS.md) and [domain language](CONTEXT.md).

The initial SvelteKit homepage, custom DaisyUI theme, responsive navigation and static build configuration are implemented. Appointments link to the external booking provider; the prescription form and allergy questionnaire become live forms later (ADR 0003). Full archive migration is required: the site blocks automated requests, so a provider content export is the recommended source (docs/HANDOFF.md).

Discovery scripts use Python's standard library. `scripts/discover_site.py` performs public HTTP reads and downloads; `scripts/build_discovery_reports.py` generates local inventories from the saved evidence. Downloads include original page/style/script evidence and must not be treated as trusted application dependencies. The snapshot is dated November 16, 2026; rerunning the crawler refreshes it.

## Local development

Requires Node 22 or newer (`.nvmrc`). Run `npm ci`, then `npm run dev`.

| Command | What it does |
| --- | --- |
| `npm run dev` | Local dev server |
| `npm run build` | Writes `static/_redirects` from the legacy route rules, then builds the prerendered site into `build/` |
| `npm run preview` | Serves the production build locally (restart it after every build) |
| `npm run check` | Svelte and TypeScript checks |
| `npm run format` / `format:check` | Prettier |
| `npm test` | Unit tests (Vitest): redirects, route coverage, archive parser, content validation |
| `npm run test:e2e` | Browser tests (Playwright, desktop and phone) including axe accessibility scans; builds and serves the site itself. Run `npx playwright install chromium` once first |
| `npm run check:routes` | After a build: fails if any old itchypetvet.com URL would 404 or redirect twice |

CI (`.github/workflows/ci.yml`) runs all of these on pushes to `main` and on pull requests.

## Content (Sanity)

Content comes from Sanity at build time; until the project is connected, builds read `content/local/*.json`. Setup, tokens, deploy hooks and restoring old versions are in [docs/SANITY.md](docs/SANITY.md). The Studio lives in `studio/` with its own `package.json`.

## Deploying (Cloudflare Pages)

Build command `npm run build`, output directory `build`, Node 22. Production deploys from `main`, previews from other branches. Set the environment variables listed in [docs/SANITY.md](docs/SANITY.md). Unknown routes return the static 404 page; there is no SPA fallback. Old URLs redirect through the generated `_redirects` file. Not yet deployed: the Pages project must be created under the developer's Cloudflare account (T-002).

## Design

Design rules are in [DESIGN.md](DESIGN.md) and product context in [PRODUCT.md](PRODUCT.md). `/style-guide/` (not indexed) shows every content block together.

Image provenance: `static/images/provenance.json`. Original discovery files are unchanged. Fonts are self-hosted via Fontsource packages with included licenses.
