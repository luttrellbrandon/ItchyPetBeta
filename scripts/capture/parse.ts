// --------------------------------JavaScript----------------------------------
// Turns a saved itchypetvet.com archive page into a plain record (ticket T-030).
// Records feed the news, FAQ and video importers (T-031 to T-033).

import { parseHTML } from 'linkedom';

// Public Properties:
export type ArchiveKind = 'news' | 'faq' | 'video';

export interface ArchiveRecord {
  kind: ArchiveKind;
  title: string;
  /** ISO date (YYYY-MM-DD); only news pages show one. */
  publishedAt?: string;
  /** Main content HTML with the theme's category/credit footer and intro image removed. */
  bodyHtml: string;
  categories: string[];
  /** Source credit or license note shown under syndicated articles. */
  credit?: string;
  heroImage?: { src: string; alt: string };
  /** Self-hosted video files (LifeLearn), present on video pages. */
  video?: { poster?: string; sources: { src: string; type: string }[] };
}

// Private Properties:
const months: Record<string, string> = {
  Jan: '01',
  Feb: '02',
  Mar: '03',
  Apr: '04',
  May: '05',
  Jun: '06',
  Jul: '07',
  Aug: '08',
  Sep: '09',
  Oct: '10',
  Nov: '11',
  Dec: '12'
};

// Functions:
/** Reads the theme's `<p class="date"><span class="mon">Nov</span>...` block as an ISO date. */
function readDate(document: Document): string | undefined {
  const part = (name: string) =>
    document.querySelector(`[role="main"] .date .${name}`)?.textContent?.trim();
  const mon = part('mon');
  const day = part('day');
  const year = part('year');
  if (!mon || !day || !year || !months[mon]) return undefined;
  return `${year}-${months[mon]}-${day.padStart(2, '0')}`;
}

/** Parses one saved archive page. Throws when the page has no headline (an empty or blocked capture). */
export function parseArchivePage(
  html: string,
  kind: ArchiveKind
): ArchiveRecord {
  const { document } = parseHTML(html);
  const title = document.querySelector('[role="main"] h1')?.textContent?.trim();
  if (!title)
    throw new Error('No headline found; the capture may be empty or blocked.');

  const content = document.querySelector('[role="main"] .post-content');
  if (!content) throw new Error(`No post content found for "${title}".`);

  // The theme ends articles with <p class="meta"> blocks: first the category, then any credit note.
  const metaTexts = [...content.querySelectorAll('p.meta')].map(
    (p) => p.textContent?.trim() ?? ''
  );
  content.querySelectorAll('p.meta').forEach((p) => p.remove());
  const credit = metaTexts.find((text) => text.startsWith('Note:'));
  const categories = metaTexts.filter((text) => text && text !== credit);

  const introImage = content.querySelector('.intro img');
  const heroImage = introImage
    ? {
        src: introImage.getAttribute('src') ?? '',
        alt: introImage.getAttribute('alt') ?? ''
      }
    : undefined;
  content.querySelector('.intro')?.remove();

  // Video pages wrap an old HTML5/Flash player; keep the file list and drop the player markup.
  const player = content.querySelector('video');
  const video = player
    ? {
        poster: player.getAttribute('poster') ?? undefined,
        sources: [...player.querySelectorAll('source')].map((source) => ({
          src: source.getAttribute('src') ?? '',
          type: (source.getAttribute('type') ?? '').split(';')[0].trim()
        }))
      }
    : undefined;
  content.querySelector('.ll-video-post-wrapper')?.remove();

  return {
    kind,
    title,
    publishedAt: kind === 'news' ? readDate(document) : undefined,
    bodyHtml: content.innerHTML.trim(),
    categories,
    credit,
    heroImage,
    video
  };
}
