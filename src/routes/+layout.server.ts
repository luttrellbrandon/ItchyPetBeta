import { getSiteSettings } from '$lib/server/content';

// Loading settings here validates all CMS content on every build (T-003).
// The header and footer switch to these settings in T-010.
export async function load() {
  return { siteSettings: await getSiteSettings() };
}
