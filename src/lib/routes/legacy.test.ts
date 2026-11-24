import { describe, expect, it } from 'vitest';
import { buildRedirects, resolveLegacy } from './legacy';

describe('buildRedirects', () => {
  it('writes a 301 rule for both slash variants of each changed path', () => {
    expect(buildRedirects(['/about-us/team/'])).toBe(
      [
        '/about-us/team /about/team/ 301',
        '/about-us/team/ /about/team/ 301',
        ''
      ].join('\n')
    );
  });

  it('skips paths that are unchanged or unknown', () => {
    expect(
      buildRedirects(['/services/allergy-testing/', '/not-a-real-page/'])
    ).toBe('');
  });

  it('writes each rule once when the same path appears twice', () => {
    expect(
      buildRedirects(['/links/', '/links']).split('\n').filter(Boolean)
    ).toHaveLength(2);
  });
});

describe('resolveLegacy', () => {
  it('maps a renamed section page to its new route', () => {
    expect(resolveLegacy('/new-clients/what-to-expect/')).toBe(
      '/new-patients/what-to-expect/'
    );
  });

  it('sends every paginated news and FAQ list page to its new list', () => {
    expect(resolveLegacy('/pet-health-resources/news-2/page/7/')).toBe(
      '/news/'
    );
    expect(resolveLegacy('/faq-category/veterinary-health-care/page/4/')).toBe(
      '/faq/health-care/'
    );
  });

  it('gives FAQ records a clean slug with encoded punctuation removed', () => {
    expect(
      resolveLegacy(
        '/faqs/is-it-ok-to-call-with-questions-about-my-pet%e2%80%99s-health/'
      )
    ).toBe('/faq/is-it-ok-to-call-with-questions-about-my-pets-health/');
  });

  it('keeps news article slugs, dropping only encoded punctuation', () => {
    expect(resolveLegacy('/news/hairballs-in-cats')).toBe(
      '/news/hairballs-in-cats/'
    );
    expect(resolveLegacy('/news/how-clean-is-your-pet%e2%80%99s-mouth')).toBe(
      '/news/how-clean-is-your-pets-mouth/'
    );
  });

  it('moves video pages under Pet Health', () => {
    expect(resolveLegacy('/videos/how-to-give-your-cat-a-pill/')).toBe(
      '/pet-health/videos/how-to-give-your-cat-a-pill/'
    );
  });

  it('returns null for paths that were never on the old site', () => {
    expect(resolveLegacy('/not-a-real-page/')).toBeNull();
  });

  it('accepts the legacy path without its trailing slash', () => {
    expect(resolveLegacy('/service-category/additionalservices')).toBe(
      '/services/category/additionalservices/'
    );
  });
});
