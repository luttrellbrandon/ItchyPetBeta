// --------------------------------JavaScript----------------------------------
// Loads CMS content at build time (ticket T-003, ADR 0002).
//
// When SANITY_PROJECT_ID is set, published documents come from Sanity using a
// read token. Until the developer connects the project, content comes from the
// JSON files in content/local/. Either way the whole set is validated once per
// build: errors fail the build, and open clinic questions print as warnings.
// This module lives under $lib/server so the token can never reach the browser.

import { createClient } from '@sanity/client';
import { env } from '$env/dynamic/private';
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { contentRules } from '$lib/content/rules';
import type { SiteSettings } from '$lib/content/types';
import { validateContent, type ContentDocument } from '$lib/content/validate';

// Private Properties:
const localContentDir = 'content/local';
let loaded: Promise<ContentDocument[]> | undefined;

// Functions:
async function fetchFromSanity(): Promise<ContentDocument[]> {
  const client = createClient({
    projectId: env.SANITY_PROJECT_ID,
    dataset: env.SANITY_DATASET || 'production',
    apiVersion: '2026-11-01',
    token: env.SANITY_READ_TOKEN,
    useCdn: false,
    perspective: 'published'
  });
  return client.fetch<ContentDocument[]>(
    '*[!(_id in path("drafts.**")) && !(_type match "sanity.*")]'
  );
}

function readLocalContent(): ContentDocument[] {
  return readdirSync(localContentDir)
    .filter((file) => file.endsWith('.json'))
    .flatMap(
      (file) =>
        JSON.parse(
          readFileSync(join(localContentDir, file), 'utf8')
        ) as ContentDocument[]
    );
}

async function loadAndValidate(): Promise<ContentDocument[]> {
  const documents = env.SANITY_PROJECT_ID
    ? await fetchFromSanity()
    : readLocalContent();
  const report = validateContent(documents, contentRules);
  for (const warning of report.warnings) console.warn(`[content] ${warning}`);
  if (report.errors.length)
    throw new Error(`Content validation failed:\n${report.errors.join('\n')}`);
  return documents;
}

/** All published, validated documents. Fetched and checked once per build. */
export function loadContent(): Promise<ContentDocument[]> {
  loaded ??= loadAndValidate();
  return loaded;
}

/** The single site settings document. */
export async function getSiteSettings(): Promise<SiteSettings> {
  const settings = (await loadContent()).find(
    (document) => document._type === 'siteSettings'
  );
  if (!settings)
    throw new Error('No siteSettings document found in the CMS content.');
  return settings as unknown as SiteSettings;
}
