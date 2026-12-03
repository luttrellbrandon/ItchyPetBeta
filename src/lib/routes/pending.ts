// --------------------------------JavaScript----------------------------------
// New routes that open tickets will build. The coverage check (T-004) allows
// legacy URLs to point here until the ticket ships. Remove an entry when its
// ticket's pages are built; this list must be empty before launch (T-052).

import type { PendingRoute } from './coverage.ts';

// Public Properties:
export const pendingRoutes: PendingRoute[] = [
  { prefix: '/locations/', ticket: 'T-011' },
  { prefix: '/contact/', ticket: 'T-011' },
  { prefix: '/new-patients/tour/', ticket: 'T-015' },
  { prefix: '/new-patients/handouts/', ticket: 'T-020' },
  { prefix: '/new-patients/', ticket: 'T-014' },
  { prefix: '/about/before-and-after/', ticket: 'T-018' },
  { prefix: '/about/testimonials/', ticket: 'T-019' },
  { prefix: '/about/', ticket: 'T-016' },
  { prefix: '/services/', ticket: 'T-017' },
  { prefix: '/pet-health/videos/', ticket: 'T-033' },
  { prefix: '/pet-health/', ticket: 'T-021' },
  { prefix: '/news/', ticket: 'T-031' },
  { prefix: '/faq/', ticket: 'T-032' },
  { prefix: '/forms/prescription-request/', ticket: 'T-041' },
  { prefix: '/forms/skin-allergy-questionnaire/', ticket: 'T-042' },
  { prefix: '/forms/', ticket: 'T-040' },
  { prefix: '/appointments/', ticket: 'T-040' }
];
