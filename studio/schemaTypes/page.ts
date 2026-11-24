// A general content page (T-005), used by New Patients, About and similar pages.
// The site reads `slug` as a plain string (see src/lib/content/types.ts Page), so
// the GROQ query or import maps `slug.current` to `slug`.

import { defineArrayMember, defineField, defineType } from 'sanity';

export const page = defineType({
  name: 'page',
  title: 'Page',
  type: 'document',
  fields: [
    defineField({ name: 'title', title: 'Title', type: 'string', validation: (rule) => rule.required() }),
    defineField({
      name: 'slug',
      title: 'Web address',
      type: 'slug',
      options: { source: 'title' },
      description: 'The last part of the page address. Changing it breaks existing links.',
      validation: (rule) => rule.required()
    }),
    defineField({ name: 'summary', title: 'Summary', type: 'text', rows: 2, description: 'One or two sentences under the title; also used in search results.' }),
    defineField({ name: 'heroImage', title: 'Top photo', type: 'accessibleImage' }),
    defineField({ name: 'body', title: 'Body', type: 'bodyContent', validation: (rule) => rule.required() }),
    defineField({ name: 'relatedLinks', title: 'Related links', type: 'array', of: [defineArrayMember({ type: 'ctaLink' })] }),
    defineField({
      name: 'seo',
      title: 'Search and sharing',
      type: 'object',
      options: { collapsible: true, collapsed: true },
      fields: [
        defineField({ name: 'title', title: 'Search title', type: 'string', validation: (rule) => rule.max(70) }),
        defineField({ name: 'description', title: 'Search description', type: 'text', rows: 2, validation: (rule) => rule.max(160) }),
        defineField({ name: 'noIndex', title: 'Hide from search engines', type: 'boolean' })
      ]
    }),
    defineField({ name: 'clinicQuestion', title: 'Open question for the clinic', type: 'string', description: 'Developer use: clear it once answered.' })
  ],
  preview: { select: { title: 'title', subtitle: 'slug.current' } }
});
