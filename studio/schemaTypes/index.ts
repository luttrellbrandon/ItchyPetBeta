// Every document and object type the Studio edits. Each content ticket adds its
// schema here and its required fields to src/lib/content/rules.ts.

import {
  accessibleImage,
  bodyContent,
  callout,
  ctaGroup,
  ctaLink,
  fileLink,
  imageBlock,
  twoColumn,
  videoEmbed
} from './blocks';
import { page } from './page';
import { siteSettings } from './siteSettings';

export const schemaTypes = [
  siteSettings,
  page,
  accessibleImage,
  bodyContent,
  imageBlock,
  callout,
  ctaLink,
  ctaGroup,
  twoColumn,
  videoEmbed,
  fileLink
];
