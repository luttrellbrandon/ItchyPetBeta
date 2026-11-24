// --------------------------------JavaScript----------------------------------
// Legacy itchypetvet.com paths and where they live on the rebuilt site.
// Source of truth: docs/ROUTE-MAP.md. Every changed path gets a 301 redirect.

// Public Properties:
/** Exact legacy paths (always written with a trailing slash) and their new routes. */
export const legacyRoutes: Record<string, string> = {
  // New Patients
  '/new-clients/': '/new-patients/',
  '/new-clients/what-to-expect/': '/new-patients/what-to-expect/',
  '/new-clients/new-clients/what-to-expect/': '/new-patients/what-to-expect/',
  '/why-a-veterinary-dermatologist/':
    '/new-patients/why-a-veterinary-dermatologist/',
  '/new-clients/take-a-tour/': '/new-patients/tour/',
  '/new-clients/patient-handouts/': '/new-patients/handouts/',
  // About, team, locations
  '/about-us/': '/about/',
  '/about-us/team/': '/about/team/',
  '/team/dr-caitlin-contreary/': '/about/team/dr-caitlin-contreary/',
  '/team/dr-katherine-doerr/': '/about/team/dr-katherine-doerr/',
  '/about-us/location/': '/locations/',
  '/locations/main-office/': '/locations/altamonte/',
  '/new-clients/locations/main-office/': '/locations/altamonte/',
  '/locations/rockledge-office/': '/locations/rockledge/',
  '/our-patients-before-and-after/': '/about/before-and-after/',
  '/testimonials/': '/about/testimonials/',
  '/testimonial/rocco-grillo/': '/about/testimonials/rocco-grillo/',
  '/testimonial/titus-moore/': '/about/testimonials/titus-moore/',
  '/testimonial/briggette-stawinsky/':
    '/about/testimonials/briggette-stawinsky/',
  '/testimonial/sasha-sackler/': '/about/testimonials/sasha-sackler/',
  // Services
  '/all-services/': '/services/',
  '/service-category/medicalservices/': '/services/category/medicalservices/',
  '/service-category/anesthesiapatientmonitoring/':
    '/services/category/anesthesiapatientmonitoring/',
  '/service-category/preventiveservices/':
    '/services/category/preventiveservices/',
  '/service-category/additionalservices/':
    '/services/category/additionalservices/',
  // Pet Health
  '/pet-health-resources/': '/pet-health/',
  '/pet-health-resources/online-pharmacy/': '/pet-health/pharmacy/',
  '/pet-insurance-info/': '/pet-health/insurance/',
  '/links/': '/pet-health/links/',
  '/pet-health-resources/helpful-tips-video-clips/': '/pet-health/videos/',
  '/video-category/helpful-tips-for-cats/': '/pet-health/videos/cats/',
  '/video-category/helpful-tips-for-dogs/': '/pet-health/videos/dogs/',
  // News and FAQ hubs (individual records are handled by archive rules)
  '/pet-health-resources/news-2/': '/news/',
  '/pet-health-resources/faqs/': '/faq/',
  '/faq-category/hospitalfaq/': '/faq/hospital/',
  '/faq-category/hospitalfaq/page/2/': '/faq/hospital/',
  '/faq-category/veterinary-health-care/': '/faq/health-care/',
  // Forms
  '/forms/make-an-appointment-2/': '/appointments/',
  '/prescription-request-form/': '/forms/prescription-request/',
  '/refills/': '/forms/prescription-request/',
  '/skin-allergy-testing-questionnaire/': '/forms/skin-allergy-questionnaire/',
  // Pages that 404 on the source site
  '/author/vetderm/': '/',
  '/pet-health-resources/pet-health-checker/': '/pet-health/'
};

// Functions:
/** Adds the trailing slash every legacy key and new route uses. */
export function withTrailingSlash(path: string): string {
  return path.endsWith('/') ? path : `${path}/`;
}

/** Legacy list pagination (`.../page/<n>/`) lands on the first page of the new list. */
function stripPagination(path: string): string {
  return path.replace(/page\/\d+\/$/, '');
}

/**
 * Turns a legacy WordPress slug into the slug used on the new site. Encoded
 * punctuation such as `%e2%80%99` (a curly apostrophe) is removed, so
 * "pet%e2%80%99s" becomes "pets". Archive importers must use this same function
 * so imported records and their redirects agree.
 */
export function cleanSlug(legacySlug: string): string {
  let decoded: string;
  try {
    decoded = decodeURIComponent(legacySlug);
  } catch {
    decoded = legacySlug;
  }
  return decoded
    .toLowerCase()
    .replace(/[^a-z0-9-]/g, '')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '');
}

/** Archive families whose individual records move with a cleaned slug. */
const archiveFamilies: { from: RegExp; to: (slug: string) => string }[] = [
  { from: /^\/news\/([^/]+)\/$/, to: (slug) => `/news/${slug}/` },
  { from: /^\/faqs\/([^/]+)\/$/, to: (slug) => `/faq/${slug}/` },
  { from: /^\/videos\/([^/]+)\/$/, to: (slug) => `/pet-health/videos/${slug}/` }
];

/** Returns the new route for a legacy path, or null when the path is not a known legacy URL. */
export function resolveLegacy(path: string): string | null {
  const normalized = withTrailingSlash(path);
  const fixed =
    legacyRoutes[normalized] ?? legacyRoutes[stripPagination(normalized)];
  if (fixed) return fixed;

  for (const family of archiveFamilies) {
    const match = normalized.match(family.from);
    if (match) return family.to(cleanSlug(match[1]));
  }
  return null;
}

/**
 * Builds Cloudflare Pages `_redirects` content for the given legacy paths. Each
 * changed path gets a 301 rule with and without its trailing slash; paths that
 * keep their URL, or are unknown, produce no rule.
 */
export function buildRedirects(legacyPaths: string[]): string {
  const rules = new Map<string, string>();
  for (const path of legacyPaths) {
    const destination = resolveLegacy(path);
    const withSlash = withTrailingSlash(path);
    if (!destination || destination === withSlash) continue;
    rules.set(withSlash.slice(0, -1) || '/', destination);
    rules.set(withSlash, destination);
  }
  return [...rules].map(([from, to]) => `${from} ${to} 301\n`).join('');
}
