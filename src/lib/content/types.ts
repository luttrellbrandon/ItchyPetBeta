// --------------------------------JavaScript----------------------------------
// Shapes of CMS documents the site reads. Keep in sync with studio/schemaTypes.

// Public Properties:
export interface ImageRef {
  /** Local path (fallback content) or a Sanity image asset reference. */
  src?: string;
  asset?: { _ref: string };
  crop?: { top: number; bottom: number; left: number; right: number };
  hotspot?: { x: number; y: number; height: number; width: number };
  alt: string;
  width?: number;
  height?: number;
}

export interface SiteSettings {
  _id: 'siteSettings';
  _type: 'siteSettings';
  practiceName: string;
  logo: ImageRef;
  phone: string;
  email: string;
  bookingUrl: string;
  pharmacyUrl: string;
  socialLinks: { label: string; url: string }[];
  seo: { title: string; description: string };
  footerNote?: string;
  clinicQuestion?: string;
}
