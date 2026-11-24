// Site-wide settings (T-003 stub; T-010 extends it). Field names match
// src/lib/content/types.ts and the required fields in src/lib/content/rules.ts.

import { defineField, defineType } from 'sanity';

export const siteSettings = defineType({
  name: 'siteSettings',
  title: 'Site settings',
  type: 'document',
  fields: [
    defineField({ name: 'practiceName', title: 'Practice name', type: 'string', validation: (rule) => rule.required() }),
    defineField({
      name: 'logo',
      title: 'Logo',
      type: 'image',
      fields: [
        defineField({
          name: 'alt',
          title: 'Alternative text',
          type: 'string',
          description: 'Describe the logo for people who cannot see it, usually the practice name.',
          validation: (rule) => rule.required()
        })
      ]
    }),
    defineField({
      name: 'phone',
      title: 'Main phone number',
      type: 'string',
      description: 'Shown in the header, footer and every "Call" button.',
      validation: (rule) => rule.required()
    }),
    defineField({ name: 'email', title: 'Public email address', type: 'string', validation: (rule) => rule.required().email() }),
    defineField({
      name: 'bookingUrl',
      title: 'Appointment booking link',
      type: 'url',
      description: 'Where "Request a visit" sends new patients (GreatPetCare).',
      validation: (rule) => rule.required()
    }),
    defineField({ name: 'pharmacyUrl', title: 'Online pharmacy link', type: 'url', validation: (rule) => rule.required() }),
    defineField({
      name: 'socialLinks',
      title: 'Social media links',
      type: 'array',
      of: [
        {
          type: 'object',
          fields: [
            defineField({ name: 'label', title: 'Label', type: 'string', validation: (rule) => rule.required() }),
            defineField({ name: 'url', title: 'Link', type: 'url', validation: (rule) => rule.required() })
          ]
        }
      ]
    }),
    defineField({
      name: 'seo',
      title: 'Search and sharing defaults',
      type: 'object',
      fields: [
        defineField({ name: 'title', title: 'Default page title', type: 'string', validation: (rule) => rule.max(70) }),
        defineField({ name: 'description', title: 'Default description', type: 'text', rows: 3, validation: (rule) => rule.max(160) })
      ]
    }),
    defineField({
      name: 'socialImage',
      title: 'Default sharing image',
      type: 'accessibleImage',
      description: 'Shown when a page is shared on social media or in messages, unless the page has its own top photo.'
    }),
    defineField({ name: 'footerNote', title: 'Footer message', type: 'text', rows: 2 }),
    defineField({
      name: 'clinicQuestion',
      title: 'Open question for the clinic',
      type: 'string',
      description: 'Developer use: an unresolved fact to confirm before launch. Clear it once answered.'
    })
  ]
});
