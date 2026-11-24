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
  /** Default image for link previews on social media and messaging apps. */
  socialImage?: ImageRef;
  footerNote?: string;
  clinicQuestion?: string;
}

/** A link shown as a button or text link. `primary` marks the one solid action in a group. */
export interface CtaLink {
  label: string;
  href: string;
  primary?: boolean;
}

/** Portable Text from Sanity: an array of text blocks and the custom blocks below. */
export type BodyContent = Array<{
  _type: string;
  _key: string;
  [field: string]: unknown;
}>;

export interface ImageBlock {
  _type: 'imageBlock';
  _key: string;
  image: ImageRef;
  caption?: string;
}

export interface CalloutBlock {
  _type: 'callout';
  _key: string;
  tone: 'info' | 'important';
  title?: string;
  text: string;
}

export interface CtaGroupBlock {
  _type: 'ctaGroup';
  _key: string;
  links: CtaLink[];
}

export interface TwoColumnBlock {
  _type: 'twoColumn';
  _key: string;
  heading?: string;
  text: string;
  image: ImageRef;
  imageSide: 'left' | 'right';
}

export interface VideoBlock {
  _type: 'videoEmbed';
  _key: string;
  title: string;
  /** A YouTube watch/share URL, or a direct video file URL (for example a LifeLearn MP4). */
  url: string;
  poster?: ImageRef;
  transcript?: string;
}

export interface FileLinkBlock {
  _type: 'fileLink';
  _key: string;
  title: string;
  description?: string;
  url: string;
  /** File type and size shown next to the link, for example "PDF, 240 KB". */
  fileInfo?: string;
}

/** One entry in a divided list: list pages, related content and search results. */
export interface ListItem {
  title: string;
  href: string;
  summary?: string;
  /** Small line under the title, such as a date or category. */
  meta?: string;
}

export interface Breadcrumb {
  label: string;
  href: string;
}

export interface Page {
  _id: string;
  _type: 'page';
  title: string;
  slug: string;
  summary?: string;
  heroImage?: ImageRef;
  body: BodyContent;
  relatedLinks?: CtaLink[];
  seo?: { title?: string; description?: string; noIndex?: boolean };
  clinicQuestion?: string;
}
