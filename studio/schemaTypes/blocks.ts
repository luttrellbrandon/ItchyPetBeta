// Body content the editor can build pages from (T-005). This is the limited block
// set in PLAN.md: no raw HTML. Each type here has a renderer in
// src/lib/components/blocks/ and a shape in src/lib/content/types.ts.

import { defineArrayMember, defineField, defineType } from 'sanity';

const altText = defineField({
  name: 'alt',
  title: 'Alternative text',
  type: 'string',
  description: 'Describe what the photo shows for people who cannot see it. Required.',
  validation: (rule) => rule.required()
});

/** A photo with required alt text and the hotspot (the part that must stay in view when cropped). */
export const accessibleImage = defineType({
  name: 'accessibleImage',
  title: 'Image',
  type: 'image',
  options: { hotspot: true },
  fields: [altText]
});

export const imageBlock = defineType({
  name: 'imageBlock',
  title: 'Photo',
  type: 'object',
  fields: [
    defineField({ name: 'image', title: 'Photo', type: 'accessibleImage', validation: (rule) => rule.required() }),
    defineField({ name: 'caption', title: 'Caption', type: 'string' })
  ],
  preview: { select: { title: 'caption', media: 'image' } }
});

export const callout = defineType({
  name: 'callout',
  title: 'Callout',
  type: 'object',
  fields: [
    defineField({
      name: 'tone',
      title: 'Type',
      type: 'string',
      options: { list: [{ title: 'Information', value: 'info' }, { title: 'Important', value: 'important' }] },
      initialValue: 'info',
      validation: (rule) => rule.required()
    }),
    defineField({ name: 'title', title: 'Title', type: 'string' }),
    defineField({ name: 'text', title: 'Text', type: 'text', rows: 3, validation: (rule) => rule.required() })
  ],
  preview: { select: { title: 'title', subtitle: 'text' } }
});

export const ctaLink = defineType({
  name: 'ctaLink',
  title: 'Button',
  type: 'object',
  fields: [
    defineField({ name: 'label', title: 'Button text', type: 'string', description: 'Name the action, e.g. "Request a visit".', validation: (rule) => rule.required() }),
    defineField({ name: 'href', title: 'Link', type: 'string', description: 'A page path like /new-patients/, a full https:// link, or tel:+14079863376.', validation: (rule) => rule.required() }),
    defineField({ name: 'primary', title: 'Main action', type: 'boolean', description: 'Only one button per group is shown as the solid main action.' })
  ]
});

export const ctaGroup = defineType({
  name: 'ctaGroup',
  title: 'Buttons',
  type: 'object',
  fields: [
    defineField({
      name: 'links',
      title: 'Buttons',
      type: 'array',
      of: [defineArrayMember({ type: 'ctaLink' })],
      validation: (rule) => rule.required().min(1).max(4)
    })
  ],
  preview: { select: { title: 'links.0.label' }, prepare: ({ title }) => ({ title: `Buttons: ${title ?? ''}` }) }
});

export const twoColumn = defineType({
  name: 'twoColumn',
  title: 'Text beside a photo',
  type: 'object',
  fields: [
    defineField({ name: 'heading', title: 'Heading', type: 'string' }),
    defineField({ name: 'text', title: 'Text', type: 'text', rows: 4, validation: (rule) => rule.required() }),
    defineField({ name: 'image', title: 'Photo', type: 'accessibleImage', validation: (rule) => rule.required() }),
    defineField({
      name: 'imageSide',
      title: 'Photo side on wide screens',
      type: 'string',
      options: { list: ['left', 'right'], layout: 'radio' },
      initialValue: 'right'
    })
  ],
  preview: { select: { title: 'heading', media: 'image' } }
});

export const videoEmbed = defineType({
  name: 'videoEmbed',
  title: 'Video',
  type: 'object',
  fields: [
    defineField({ name: 'title', title: 'Title', type: 'string', validation: (rule) => rule.required() }),
    defineField({ name: 'url', title: 'Video link', type: 'url', description: 'A YouTube link or a direct .mp4 file link.', validation: (rule) => rule.required() }),
    defineField({ name: 'poster', title: 'Cover image', type: 'accessibleImage' }),
    defineField({ name: 'transcript', title: 'Transcript', type: 'text', rows: 6, description: 'Recommended: a text version for people who cannot watch or hear the video.' })
  ],
  preview: { select: { title: 'title', subtitle: 'url' } }
});

export const fileLink = defineType({
  name: 'fileLink',
  title: 'File download',
  type: 'object',
  fields: [
    defineField({ name: 'title', title: 'Title', type: 'string', validation: (rule) => rule.required() }),
    defineField({ name: 'description', title: 'Description', type: 'string' }),
    defineField({ name: 'url', title: 'File link', type: 'url', validation: (rule) => rule.required() }),
    defineField({ name: 'fileInfo', title: 'File type and size', type: 'string', description: 'Shown next to the link, e.g. "PDF, 240 KB".' })
  ],
  preview: { select: { title: 'title', subtitle: 'fileInfo' } }
});

/** Rich text plus the custom blocks above. Headings start at h2 because the page title is the h1. */
export const bodyContent = defineType({
  name: 'bodyContent',
  title: 'Body',
  type: 'array',
  of: [
    defineArrayMember({
      type: 'block',
      styles: [
        { title: 'Paragraph', value: 'normal' },
        { title: 'Heading', value: 'h2' },
        { title: 'Subheading', value: 'h3' },
        { title: 'Quote', value: 'blockquote' }
      ],
      lists: [
        { title: 'Bullets', value: 'bullet' },
        { title: 'Numbered', value: 'number' }
      ],
      marks: {
        decorators: [
          { title: 'Bold', value: 'strong' },
          { title: 'Italic', value: 'em' }
        ],
        annotations: [
          defineArrayMember({
            name: 'link',
            title: 'Link',
            type: 'object',
            fields: [defineField({ name: 'href', title: 'Link', type: 'string', validation: (rule) => rule.required() })]
          })
        ]
      }
    }),
    defineArrayMember({ type: 'imageBlock' }),
    defineArrayMember({ type: 'callout' }),
    defineArrayMember({ type: 'ctaGroup' }),
    defineArrayMember({ type: 'twoColumn' }),
    defineArrayMember({ type: 'videoEmbed' }),
    defineArrayMember({ type: 'fileLink' })
  ]
});
