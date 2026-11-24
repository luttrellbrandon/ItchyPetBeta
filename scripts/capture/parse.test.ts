import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { parseArchivePage } from './parse.ts';

// Real pages saved during discovery; they never change, so they make stable fixtures.
const saved = (name: string) =>
  readFileSync(`discovery/2026-11-16/pages/${name}`, 'utf8');

describe('parseArchivePage: faq', () => {
  const faq = parseArchivePage(
    saved('9f191b992b13-is-it-ok-to-call-with-questions-about-my-pet_s-health'),
    'faq'
  );

  it('reads the question and its answer', () => {
    expect(faq.title).toBe(
      'Is it OK to call with questions about my pet’s health?'
    );
    expect(faq.bodyHtml).toMatch(
      /^<p>Absolutely\. We are always here to answer questions\./
    );
    expect(faq.publishedAt).toBeUndefined();
  });
});

describe('parseArchivePage: video', () => {
  const video = parseArchivePage(
    saved('fb8e6c9932a8-how-to-give-your-cat-a-pill'),
    'video'
  );

  it('lists the hosted video files and poster', () => {
    expect(video.video?.poster).toBe(
      'https://itchypetvet.com/files/2025/09/TN-Cat-Pill-HT-scaled.jpg'
    );
    expect(video.video?.sources).toContainEqual({
      src: 'https://web4.lifelearn.com/video/Give_your_cat_a_pill_720.mp4',
      type: 'video/mp4'
    });
  });

  it('keeps the timed instructions as the transcript, without the old player markup', () => {
    expect(video.bodyHtml).toContain('<h3>Instructions</h3>');
    expect(video.bodyHtml).toContain(
      'Start by seeing if your cat will take the pill on their own.'
    );
    expect(video.bodyHtml).not.toContain('<video');
    expect(video.bodyHtml).not.toContain('flowplayer');
  });
});

describe('parseArchivePage: empty capture', () => {
  it('rejects a page with no headline', () => {
    expect(() =>
      parseArchivePage('<html><body></body></html>', 'news')
    ).toThrow(/No headline/);
  });
});

describe('parseArchivePage: news', () => {
  const article = parseArchivePage(
    saved('91bc369c1aae-my-senior-pet-seems-healthy-is-wellness-care-worth-it'),
    'news'
  );

  it('reads the headline and publication date', () => {
    expect(article.title).toBe(
      'My Senior Pet Seems Healthy. Is Wellness Care Worth It?'
    );
    expect(article.publishedAt).toBe('2026-11-12');
  });

  it('keeps the article body without the category and license footer', () => {
    expect(article.bodyHtml).toContain('<h2>Why come back in six months?</h2>');
    expect(article.bodyHtml).not.toContain('LifeLearn News');
    expect(article.bodyHtml).not.toContain('licensed to this practice');
  });

  it('records the category and the source credit separately', () => {
    expect(article.categories).toEqual(['LifeLearn News']);
    expect(article.credit).toMatch(
      /^Note: This article, written by LifeLearn Animal Health/
    );
  });

  it('moves the intro image out of the body into the hero image', () => {
    expect(article.heroImage).toEqual({
      src: 'https://itchypetvet.com/wp-content/uploads/2025/03/2025_webdvm_dog_owner_vet_happy_2393207515.png',
      alt: 'image for My Senior Pet Seems Healthy. Is Wellness Care Worth It?'
    });
    expect(article.bodyHtml).not.toContain('class="intro"');
  });
});
