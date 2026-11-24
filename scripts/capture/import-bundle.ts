// --------------------------------JavaScript----------------------------------
// Imports the files downloaded by scripts/capture/browser-collector.js (ticket T-030).
//   node scripts/capture/import-bundle.ts <itchypet-archive-pages.json> <itchypet-archive-images.json>
//
// Writes a new dated folder, discovery/<date>/archive/, containing:
//   raw/<kind>/<slug>.html   the main content of each page, exactly as collected
//   images/<hash>.<ext>      every image the pages reference
//   records.json             parsed records for the T-031 to T-033 importers
//   report.json              counts, failures, empty bodies and missing images
// A second run on the same day writes to archive-2, archive-3 and so on.
// report.json lists any URL from archive-urls.json that was not collected.

import { createHash } from 'node:crypto';
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { extname, join } from 'node:path';
import { siteOrigin } from '../../src/lib/content/site.ts';
import { cleanSlug } from '../../src/lib/routes/legacy.ts';
import {
  parseArchivePage,
  type ArchiveKind,
  type ArchiveRecord
} from './parse.ts';

// Private Properties:
const origin = siteOrigin;

interface CollectedPage {
  kind: ArchiveKind;
  path: string;
  category: string | null;
  mainHtml: string;
}

interface CapturedRecord extends ArchiveRecord {
  legacyPath: string;
  slug: string;
  images: { src: string; file?: string }[];
}

// Functions:
/** Local calendar date, so an evening run is not filed under tomorrow's UTC date. */
function localDate(): string {
  const now = new Date();
  return new Date(now.getTime() - now.getTimezoneOffset() * 60_000)
    .toISOString()
    .slice(0, 10);
}

function imageFileName(src: string, type: string): string {
  const fromType = type.startsWith('image/')
    ? `.${type.slice(6).replace('jpeg', 'jpg').replace('svg+xml', 'svg')}`
    : '';
  return (
    createHash('sha1').update(src).digest('hex').slice(0, 12) +
    (extname(new URL(src).pathname) || fromType || '.bin')
  );
}

function main(): void {
  const [pagesFile, imagesFile] = process.argv.slice(2);
  if (!pagesFile || !imagesFile)
    throw new Error(
      'Usage: node scripts/capture/import-bundle.ts <pages.json> <images.json>'
    );

  const bundle = JSON.parse(readFileSync(pagesFile, 'utf8')) as {
    collectedAt: string;
    pages: CollectedPage[];
    failures: { path: string; error: string }[];
  };
  const images = JSON.parse(readFileSync(imagesFile, 'utf8')) as Record<
    string,
    { type: string; base64: string }
  >;

  // Each run gets its own folder: archive, then archive-2, archive-3 on the same day.
  // Earlier evidence is never overwritten.
  const base = `discovery/${localDate()}/archive`;
  let outDir = base;
  for (let run = 2; existsSync(outDir); run++) outDir = `${base}-${run}`;
  for (const dir of ['raw/news', 'raw/faq', 'raw/video', 'images'])
    mkdirSync(join(outDir, dir), { recursive: true });

  const savedImages = new Map<string, string>();
  for (const [src, image] of Object.entries(images)) {
    const name = imageFileName(src, image.type);
    writeFileSync(
      join(outDir, 'images', name),
      Buffer.from(image.base64, 'base64')
    );
    savedImages.set(src, name);
  }

  const records: CapturedRecord[] = [];
  const parseFailures: { path: string; error: string }[] = [];
  for (const page of bundle.pages) {
    const slug = cleanSlug(page.path.split('/').filter(Boolean).pop() ?? '');
    writeFileSync(
      join(outDir, 'raw', page.kind, `${slug}.html`),
      page.mainHtml
    );
    try {
      const record = parseArchivePage(page.mainHtml, page.kind);
      if (page.category) record.categories = [page.category];

      const sources = new Set<string>();
      if (record.heroImage?.src) sources.add(record.heroImage.src);
      if (record.video?.poster) sources.add(record.video.poster);
      for (const match of record.bodyHtml.matchAll(/<img[^>]+src="([^"]+)"/g))
        sources.add(match[1]);

      const recordImages = [...sources].map((src) => {
        const absolute = new URL(src, origin).href;
        return { src: absolute, file: savedImages.get(absolute) };
      });
      records.push({
        ...record,
        legacyPath: page.path,
        slug,
        images: recordImages
      });
    } catch (error) {
      parseFailures.push({ path: page.path, error: String(error) });
    }
  }

  // Reconcile against the URL list from discovery: anything listed but not collected is a gap.
  const known = JSON.parse(
    readFileSync('discovery/2026-11-23/archive-urls.json', 'utf8')
  ) as Record<string, string[]>;
  const collectedPaths = new Set(
    bundle.pages.map((page) => page.path.replace(/\/$/, ''))
  );
  const expected = ['news', 'hospitalFaq', 'veterinaryHealthCareFaq'].flatMap(
    (key) => known[key]
  );
  const notCollected = expected.filter(
    (path) => !collectedPaths.has(path.replace(/\/$/, ''))
  );

  const count = (kind: ArchiveKind) =>
    records.filter((record) => record.kind === kind).length;
  const report = {
    collectedAt: bundle.collectedAt,
    importedAt: new Date().toISOString(),
    collected: bundle.pages.length,
    expectedFromUrlList: expected.length,
    notCollected,
    captured: { news: count('news'), faq: count('faq'), video: count('video') },
    collectionFailures: bundle.failures,
    parseFailures,
    emptyBodies: records
      .filter((record) => !record.bodyHtml)
      .map((record) => record.legacyPath),
    missingImages: records.flatMap((record) =>
      record.images.filter((image) => !image.file).map((image) => image.src)
    )
  };
  writeFileSync(join(outDir, 'records.json'), JSON.stringify(records, null, 2));
  writeFileSync(join(outDir, 'report.json'), JSON.stringify(report, null, 2));
  console.log(`Imported into ${outDir}:`, JSON.stringify(report.captured));
  console.log(
    `not collected ${notCollected.length} of ${expected.length} listed URLs,`,
    `collection failures ${report.collectionFailures.length}, parse failures ${parseFailures.length},`,
    `empty bodies ${report.emptyBodies.length}, missing images ${report.missingImages.length}`
  );
}

main();
