import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import { checkCoverage } from './coverage';

describe('checkCoverage', () => {
  it('passes a legacy path that redirects to a built page', () => {
    const report = checkCoverage(
      ['/about-us/team/'],
      new Set(['/about/team/']),
      []
    );
    expect(report.uncovered).toEqual([]);
  });

  it('passes an unchanged path that is built', () => {
    const report = checkCoverage(
      ['/services/allergy-testing'],
      new Set(['/services/allergy-testing/']),
      []
    );
    expect(report.uncovered).toEqual([]);
  });

  it('reports a path whose destination is neither built nor pending', () => {
    const report = checkCoverage(['/about-us/team/'], new Set(), []);
    expect(report.uncovered).toEqual([
      { source: '/about-us/team/', destination: '/about/team/' }
    ]);
  });

  it('reports every legacy rule whose destination is itself a legacy path', () => {
    const report = checkCoverage([], new Set(), [], {
      '/old-a/': '/links/',
      '/links/': '/pet-health/links/'
    });
    expect(report.chains).toEqual([
      { source: '/old-a/', destination: '/links/' }
    ]);
  });

  it('finds no chains in the real legacy route table', () => {
    expect(checkCoverage([], new Set(), []).chains).toEqual([]);
  });

  it('finds no chains from any real legacy URL, archive records included', () => {
    const archive = JSON.parse(
      readFileSync('discovery/2026-11-23/archive-urls.json', 'utf8')
    );
    const inventory = readFileSync('discovery/2026-11-16/routes.csv', 'utf8')
      .split(/\r?\n/)
      .slice(1)
      .filter(Boolean)
      .map((line) => new URL(line.split(',')[0]).pathname);
    const paths = [
      ...inventory,
      ...archive.news,
      ...archive.hospitalFaq,
      ...archive.veterinaryHealthCareFaq
    ];
    expect(checkCoverage(paths, new Set(), []).chains).toEqual([]);
  });

  it('reports a legacy URL whose destination would redirect again', () => {
    const report = checkCoverage(['/old-links/'], new Set(), [], {
      '/old-links/': '/links/',
      '/links/': '/pet-health/links/'
    });
    expect(report.chains).toContainEqual({
      source: '/old-links/',
      destination: '/links/'
    });
  });

  it('allows a destination that a pending ticket will build', () => {
    const report = checkCoverage(['/news/hairballs-in-cats'], new Set(), [
      { prefix: '/news/', ticket: 'T-031' }
    ]);
    expect(report.uncovered).toEqual([]);
    expect(report.pending).toEqual([
      { source: '/news/hairballs-in-cats', ticket: 'T-031' }
    ]);
  });
});
