# Sanity setup

The CMS decision is in [ADR 0002](adr/0002-sanity-cms.md). The code is ready; connecting it needs your Sanity and Cloudflare accounts. Until it's connected, every build reads `content/local/*.json`.

## How content flows

1. The content editor publishes in Sanity Studio.
2. A Sanity webhook calls a Cloudflare Pages deploy hook.
3. Pages runs `npm run build`. `src/lib/server/content.ts` fetches all published documents with a read-only token, and `src/lib/content/validate.ts` checks them against `src/lib/content/rules.ts`.
4. A missing required field or a broken reference fails the build, so the last good deploy stays live. Each `clinicQuestion` field prints a warning.
5. The prerendered site goes live. Visitors' browsers never talk to Sanity except to load image files from Sanity's image CDN.

## One-time setup (developer)

1. **Create the project.**
   - Sign in at sanity.io and create a project with a `production` dataset (public read is fine; the site only shows published content).
   - Check the current free-tier limits (users, documents, assets, bandwidth) and record them in PLAN.md.
2. **Deploy the Studio.**
   - In `studio/`, copy `.env.example` to `.env` and set `SANITY_STUDIO_PROJECT_ID`.
   - Run `npm install`, then `npm run deploy`, and choose a studio hostname.
3. **Create tokens** (Sanity: API → Tokens):
   - **Viewer** token: used by the site build.
   - **Editor** token: used only to run migration imports from your machine. Never put it in Cloudflare.
4. **Set Cloudflare Pages variables** (production and preview), and keep `SANITY_READ_TOKEN` encrypted:
   - `SANITY_PROJECT_ID` and `PUBLIC_SANITY_PROJECT_ID` (the same value; the public one builds image URLs)
   - `SANITY_DATASET` and `PUBLIC_SANITY_DATASET`
   - `SANITY_READ_TOKEN`
   - `REQUIRE_SANITY=true` on **production** only, so a misconfigured build fails instead of publishing the local fallback content
5. **Connect publishing to deploys.**
   - In Pages, open Settings → Builds → Deploy hooks and create a hook for `main`.
   - In Sanity, open API → Webhooks and add a webhook to that URL: trigger on create, update and delete; filter `!(_id in path("drafts.**"))`. Unpublishing deletes the published document, so it also rebuilds.
   - Keep the hook URL only in Sanity.
6. **CORS:** add the Studio hostname, plus `http://localhost:3333` for local Studio, under API → CORS origins.
7. **Import content.** With `SANITY_PROJECT_ID` and `SANITY_WRITE_TOKEN` set locally, run the import scripts the content tickets add (they use `scripts/import/sanity.ts`, which writes by a stable `_id`, so re-running is safe). Import `content/local/siteSettings.json` first.
8. **Invite the content editor** with the Editor role (T-051). You keep an Administrator account.

## Local development

- No `.env`: builds use `content/local/`.
- With `.env` (copied from `.env.example`): builds read your Sanity dataset.
- Studio: `cd studio && npm run dev`.

## Adding a document type (content tickets)

1. Add the schema in `studio/schemaTypes/` and list it in `schemaTypes/index.ts`.
2. Add its TypeScript shape to `src/lib/content/types.ts`.
3. Add its required fields and references to `src/lib/content/rules.ts`.
4. Add fallback records to `content/local/<type>.json` so local builds and CI keep working.
5. Render images through `responsiveImage()` in `src/lib/content/image.ts`, which applies the editor's crop and focal point.

## Undoing a change

In Studio, open the document, choose **History**, pick an earlier version and **Restore**, then publish. The rebuild puts the previous content back. For a bad deploy unrelated to content, roll back in Cloudflare Pages (Deployments → … → Rollback).
