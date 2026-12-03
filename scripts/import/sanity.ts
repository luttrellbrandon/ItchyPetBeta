// --------------------------------JavaScript----------------------------------
// Shared helper for migration scripts that write into Sanity (ticket T-003).
//
// Documents are written by a stable id (for example `news-hairballs-in-cats`),
// so running an import twice updates the same documents instead of duplicating
// them. Needs SANITY_PROJECT_ID, SANITY_DATASET and SANITY_WRITE_TOKEN in the
// environment. The write token is for local migration runs only; never put it
// in Cloudflare Pages or the site build.

import { createClient, type SanityClient } from '@sanity/client';
import type { ContentDocument } from '../../src/lib/content/validate.ts';

// Functions:
/** A Sanity client with write access, or an error explaining what is missing. */
export function writeClient(): SanityClient {
  const { SANITY_PROJECT_ID, SANITY_DATASET, SANITY_WRITE_TOKEN } = process.env;
  if (!SANITY_PROJECT_ID || !SANITY_WRITE_TOKEN)
    throw new Error(
      'Set SANITY_PROJECT_ID and SANITY_WRITE_TOKEN to import into Sanity (see docs/SANITY.md).'
    );
  return createClient({
    projectId: SANITY_PROJECT_ID,
    dataset: SANITY_DATASET || 'production',
    apiVersion: '2026-11-01',
    token: SANITY_WRITE_TOKEN,
    useCdn: false
  });
}

/** Creates or replaces each document by its `_id`, in batches of 100 per transaction. */
export async function upsertDocuments(
  client: SanityClient,
  documents: ContentDocument[]
): Promise<void> {
  for (let start = 0; start < documents.length; start += 100) {
    const transaction = client.transaction();
    for (const document of documents.slice(start, start + 100))
      transaction.createOrReplace(document);
    await transaction.commit();
    console.log(
      `Imported ${Math.min(start + 100, documents.length)} of ${documents.length}`
    );
  }
}

/** Uploads an image file once and returns an image field that references it. */
export async function uploadImage(
  client: SanityClient,
  file: Buffer,
  filename: string,
  alt: string
): Promise<{
  _type: 'image';
  asset: { _type: 'reference'; _ref: string };
  alt: string;
}> {
  const asset = await client.assets.upload('image', file, { filename });
  return {
    _type: 'image',
    asset: { _type: 'reference', _ref: asset._id },
    alt
  };
}
