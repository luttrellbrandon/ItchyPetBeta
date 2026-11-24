// --------------------------------JavaScript----------------------------------
// Checks that every legacy itchypetvet.com URL lands on a page of the new site,
// either directly or through one redirect (ticket T-004).

import { legacyRoutes, resolveLegacy, withTrailingSlash } from './legacy.ts';

// Public Properties:
/** A route prefix that an open ticket will build; destinations under it are allowed for now. */
export interface PendingRoute {
  prefix: string;
  ticket: string;
}

export interface CoverageReport {
  /** Legacy paths whose destination is not built and not pending: these would 404. */
  uncovered: { source: string; destination: string }[];
  /** Legacy paths whose destination waits on an open ticket. Must be empty before launch (T-052). */
  pending: { source: string; ticket: string }[];
  /** Legacy rules that point at another legacy path, which would make a redirect chain. */
  chains: { source: string; destination: string }[];
}

// Functions:

/** Checks each legacy path against the set of built routes (all written with a trailing slash). */
export function checkCoverage(
  legacyPaths: string[],
  builtRoutes: Set<string>,
  pendingRoutes: PendingRoute[],
  routeTable: Record<string, string> = legacyRoutes
): CoverageReport {
  const report: CoverageReport = { uncovered: [], pending: [], chains: [] };
  for (const [source, destination] of Object.entries(routeTable)) {
    const next = routeTable[destination];
    if (next && next !== destination)
      report.chains.push({ source, destination });
  }
  for (const source of legacyPaths) {
    const destination = resolveLegacy(source) ?? withTrailingSlash(source);
    // A destination that would itself redirect makes a chain (archive families included).
    const next = resolveLegacy(destination);
    if (next && next !== destination)
      report.chains.push({ source, destination });
    if (builtRoutes.has(destination)) continue;

    const waitingOn = pendingRoutes.find((route) =>
      destination.startsWith(route.prefix)
    );
    if (waitingOn) report.pending.push({ source, ticket: waitingOn.ticket });
    else report.uncovered.push({ source, destination });
  }
  return report;
}
