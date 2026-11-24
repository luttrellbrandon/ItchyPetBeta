import { error } from '@sveltejs/kit';
import { getPage } from '$lib/server/content';

// Sample page showing every body block (T-005). Marked noindex in its content.
export async function load() {
  const page = await getPage('style-guide');
  if (!page) error(404, 'Page not found');
  return { page };
}
