# Handoff: stage 0 implementation (paused November 23, 2026)

Work is on branch `wip/stage0-foundation`. Scope agreed for this run: stage 0 tickets plus archive capture (T-030). Sanity and Cloudflare Pages are built locally, and the developer connects the accounts later.

## Done

- **T-002 test tooling (local parts).**
  - Vitest (`npm test`), Playwright with axe (`npm run test:e2e`, desktop and Pixel 7 projects) and a smoke test.
  - CI workflow in `.github/workflows/ci.yml`; Node pinned in `.nvmrc`.
  - Not done: creating the Cloudflare Pages project. That's the developer's account step.
- **T-004 redirects and coverage.**
  - `src/lib/routes/legacy.ts`: `resolveLegacy`, `cleanSlug`, `buildRedirects`.
  - `coverage.ts` (finds URLs that would 404, and redirect chains) and `pending.ts` (which open ticket will build which route).
  - `scripts/routes.ts`: `npm run build` now writes `static/_redirects`; `npm run check:routes` runs after a build. It currently passes, with 249 legacy URLs pending on open tickets.
  - 16 unit tests.
- **T-030 parser.**
  - `scripts/capture/parse.ts` turns saved news, FAQ and video pages into records. 8 tests use real pages from `discovery/2026-11-16/pages/` as fixtures.
  - `scripts/capture/browser-collector.js` runs in a normal browser tab and downloads two JSON files.
  - `scripts/capture/import-bundle.ts` turns those two files into `discovery/<date>/archive/`.
- **PRODUCT.md** written with the user: owners only, specialty-only positioning with no credential claims, calm and expert voice.

## In progress

- **T-001 design direction.** Code edits are made and typecheck passes, but the visual result is not verified: the one screenshot rendered unstyled because the preview server was serving files from before the rebuild.
  - footer heading contrast fix: renamed from DaisyUI's colliding `footer-title` class to `footer-heading`
  - contact strip moved inside the `<header>` landmark
  - book, call, directions and refill moved into the hero (before the photo on phones)
  - the small labels above headings removed
  - Lucide icons in place of text glyphs
  - service cards replaced with a divided list
  - themed selection, caret and scrollbar colors
  - nav rules scoped to `#primary-navigation`
  - 44 px tap targets on standalone links

  Next steps:
  1. `npm run build`, start a fresh `npx vite preview --port 4173`, screenshot at 390 and 1280 px (`impeccable shot`), and fix what shows.
  2. Re-run `npm run test:e2e`. The axe contrast test failed before the footer fix; it hasn't been re-run since.
  3. Write `DESIGN.md` with impeccable's `document` flow.
  4. Run `impeccable detect --json --changed`.
- **T-030 archive capture: blocked by the site.**
  - itchypetvet.com returns 403 to automated browsers and scripts, including for images. Don't change scripts to evade this.
  - The built-in browser collected the 12 video pages, but those exist only in that browser tab's memory and will be lost.
  - The site then began returning empty 202 responses to the browser as well, probably rate limiting, so collection stopped.
  - Next: retry `browser-collector.js` in the built-in browser after a cooldown (it now waits 5 s between pages and stops after three blocks in a row). The user approved downloading the two JSON files. Then run `node scripts/capture/import-bundle.ts <pages.json> <images.json>`. If it's still blocked, ask ProSites for an export.
  - **November 24 retry: still blocked.** Opening a page in the browser works, but scripted `fetch` from the page gets an empty 202. Collection is stopped rather than switched to automated page-by-page navigation, which would work around the site's bot protection. Recommended route: a content export from ProSites/LifeLearn, or WordPress Tools → Export if someone has admin access. Add an importer for that export format when it arrives; `parse.ts` already handles the page markup.

## Not started

T-003 Sanity schemas, loader and Studio config, built locally first. T-005 shared components, which depends on T-001 and T-003.

## Findings to raise with the user

- **LifeLearn license.** Every LifeLearn article ends with a note saying it is licensed to the practice for clients' personal use, and that copying or further distribution needs LifeLearn's written permission. That bears on the "migrate and publish all" decision (PLAN.md, T-031).
- **Videos are LifeLearn-hosted MP4 files**, not YouTube (`web4.lifelearn.com`). T-033's YouTube click-to-load plan needs revising, and hotlinking may stop working when the LifeLearn subscription ends.
- **A parallel design-review effort exists.** `design-review/` holds four landing-page concepts for the clinic to choose from, plus `docs/design-review/DESIGN.md` and `scripts/design-review/`, created alongside this work. If the practice picks a concept, it may replace the incumbent look refined in T-001. Reconcile before writing the root `DESIGN.md`.
- **`build/` is tracked in git** (commit 646257c on `main`), so every build dirties the tree. Decide whether to keep it tracked.
