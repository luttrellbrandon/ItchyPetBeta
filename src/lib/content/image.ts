// --------------------------------JavaScript----------------------------------
// Responsive image URLs for CMS images (ticket T-003).
// Sanity images use its image pipeline, so the editor's crop and hotspot (the
// part of the photo that must stay in view) apply at every width. Images from
// local fallback content pass through unchanged.

import { createImageUrlBuilder } from '@sanity/image-url';
import type { ImageRef } from './types.ts';

// Public Properties:
export interface ResponsiveImage {
  src: string;
  srcset?: string;
  alt: string;
  width?: number;
  height?: number;
}

/** Sanity project the images belong to. The project id is public; it appears in every image URL. */
export interface ImageProject {
  projectId: string;
  dataset: string;
}

// Functions:
/**
 * Builds `src` and `srcset` for an image at the given widths. Pass `aspectRatio`
 * (width / height) to crop around the hotspot, for example 1 for square portraits.
 */
export function responsiveImage(
  image: ImageRef,
  project: ImageProject | undefined,
  {
    widths = [480, 800, 1200, 1600],
    aspectRatio
  }: { widths?: number[]; aspectRatio?: number } = {}
): ResponsiveImage {
  if (!image.asset || !project) {
    return {
      src: image.src ?? '',
      alt: image.alt,
      width: image.width,
      height: image.height
    };
  }

  const builder = createImageUrlBuilder(project);
  const urlFor = (width: number) => {
    let url = builder.image(image).width(width).auto('format').fit('crop');
    if (aspectRatio) url = url.height(Math.round(width / aspectRatio));
    return url.url();
  };
  const largest = widths[widths.length - 1];
  return {
    src: urlFor(largest),
    srcset: widths.map((width) => `${urlFor(width)} ${width}w`).join(', '),
    alt: image.alt,
    width: largest,
    height: aspectRatio ? Math.round(largest / aspectRatio) : image.height
  };
}
