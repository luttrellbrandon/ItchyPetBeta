// --------------------------------JavaScript----------------------------------
// Required fields and references per CMS document type, checked on every build.
// Each content ticket adds its document type here alongside its Sanity schema.

import type { ContentRules } from './validate.ts';

// Public Properties:
export const contentRules: ContentRules = {
  siteSettings: {
    required: ['practiceName', 'phone', 'email', 'bookingUrl', 'pharmacyUrl']
  },
  page: { required: ['title', 'slug', 'body'] }
};
