// --------------------------------JavaScript----------------------------------
// The public Sanity project used to build image URLs. Unset during local
// development, in which case images come from content/local paths.

import { env } from '$env/dynamic/public';
import type { ImageProject } from './image.ts';

// Functions:
export function imageProject(): ImageProject | undefined {
  return env.PUBLIC_SANITY_PROJECT_ID
    ? {
        projectId: env.PUBLIC_SANITY_PROJECT_ID,
        dataset: env.PUBLIC_SANITY_DATASET || 'production'
      }
    : undefined;
}
