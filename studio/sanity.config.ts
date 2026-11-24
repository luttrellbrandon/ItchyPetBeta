// Sanity Studio for the Veterinary Dermatology Center site (ticket T-003, ADR 0002).
// Run from this folder: `npm install`, then `npm run dev` (local) or `npm run deploy`.
// The project id and dataset come from studio/.env (see docs/SANITY.md).

import { visionTool } from '@sanity/vision';
import { defineConfig } from 'sanity';
import { structureTool } from 'sanity/structure';
import { schemaTypes } from './schemaTypes';

const singletons = new Set(['siteSettings']);

export default defineConfig({
  name: 'default',
  title: 'Veterinary Dermatology Center',
  projectId: process.env.SANITY_STUDIO_PROJECT_ID ?? '',
  dataset: process.env.SANITY_STUDIO_DATASET ?? 'production',
  plugins: [
    structureTool({
      // Site settings is a single document, opened directly rather than listed.
      structure: (S) =>
        S.list()
          .title('Content')
          .items([
            S.listItem().title('Site settings').id('siteSettings').child(S.document().schemaType('siteSettings').documentId('siteSettings')),
            S.divider(),
            ...S.documentTypeListItems().filter((item) => !singletons.has(item.getId() ?? ''))
          ])
    }),
    visionTool()
  ],
  schema: {
    types: schemaTypes,
    // Prevent creating a second site settings document from the "new document" menu.
    templates: (templates) => templates.filter(({ schemaType }) => !singletons.has(schemaType))
  },
  document: {
    actions: (actions, { schemaType }) =>
      singletons.has(schemaType)
        ? actions.filter(({ action }) => action && ['publish', 'discardChanges', 'restore'].includes(action))
        : actions
  }
});
