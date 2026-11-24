import { describe, expect, it } from 'vitest';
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
