import { defineArrayMember, defineField, defineType } from 'sanity';
import { BookIcon } from '@sanity/icons/Book';
import { HomeIcon } from '@sanity/icons/Home';

// Simple rich text: paragraphs, bold/italic, links, bullet lists.
export const richText = defineType({
  name: 'richText',
  title: 'Rich Text',
  type: 'array',
  of: [
    defineArrayMember({
      type: 'block',
      styles: [
        { title: 'Paragraph', value: 'normal' },
        { title: 'Heading', value: 'h3' },
        { title: 'Quote', value: 'blockquote' },
      ],
      lists: [
        { title: 'Bullets', value: 'bullet' },
        { title: 'Numbered', value: 'number' },
      ],
      marks: {
        decorators: [
          { title: 'Bold', value: 'strong' },
          { title: 'Italic', value: 'em' },
        ],
        annotations: [
          {
            name: 'link',
            type: 'object',
            title: 'Link',
            fields: [{ name: 'href', type: 'string', title: 'Web address or page (e.g. /events)' }],
          },
        ],
      },
    }),
  ],
});

const photo = (name, title, description) =>
  defineField({
    name,
    title,
    description,
    type: 'image',
    options: { hotspot: true },
    fields: [
      defineField({
        name: 'alt',
        title: 'Describe the photo',
        type: 'string',
        description: 'For visitors using screen readers, e.g. "Choir singing on Easter Sunday".',
      }),
    ],
  });

export const homePage = defineType({
  name: 'homePage',
  title: 'Home Page',
  type: 'document',
  icon: HomeIcon,
  fields: [
    defineField({
      name: 'heroHeading',
      title: 'Big Heading',
      type: 'string',
      description: 'The large text over the main photo.',
      validation: (r) => r.max(80),
    }),
    defineField({
      name: 'heroSubheading',
      title: 'Text Under the Heading',
      type: 'text',
      rows: 2,
      validation: (r) => r.max(200),
    }),
    photo('heroImage', 'Main Photo', 'A wide (landscape) photo works best. Drag the circle to choose the focal point.'),
    defineField({
      name: 'welcomeHeading',
      title: 'Welcome Section Heading',
      type: 'string',
    }),
    defineField({
      name: 'welcomeBody',
      title: 'Welcome Section Text',
      type: 'richText',
    }),
    photo('welcomeImage', 'Welcome Section Photo'),
  ],
  preview: { prepare: () => ({ title: 'Home Page' }) },
});

export const aboutPage = defineType({
  name: 'aboutPage',
  title: 'About Page',
  type: 'document',
  icon: BookIcon,
  groups: [
    { name: 'history', title: 'Our History', default: true },
    { name: 'pastor', title: "Pastor's Letter" },
    { name: 'mission', title: 'Mission' },
  ],
  fields: [
    defineField({ name: 'historyHeading', title: 'History Heading', type: 'string', group: 'history' }),
    defineField({ name: 'history', title: 'History', type: 'richText', group: 'history' }),
    { ...photo('historyImage', 'History Photo'), group: 'history' },
    defineField({ name: 'pastorName', title: "Pastor's Name", type: 'string', group: 'pastor' }),
    defineField({ name: 'pastorTitle', title: "Pastor's Title", type: 'string', group: 'pastor', placeholder: 'Senior Pastor' }),
    { ...photo('pastorPhoto', "Pastor's Photo"), group: 'pastor' },
    defineField({ name: 'pastorLetter', title: 'Letter', type: 'richText', group: 'pastor' }),
    defineField({ name: 'pastorSignoff', title: 'Sign-off', type: 'string', group: 'pastor', placeholder: 'Yours in Christ,' }),
    defineField({ name: 'missionIntro', title: 'Mission Introduction', type: 'richText', group: 'mission' }),
    defineField({
      name: 'missionPoints',
      title: 'Mission Points',
      type: 'array',
      group: 'mission',
      of: [
        defineArrayMember({
          type: 'object',
          name: 'missionPoint',
          fields: [
            defineField({ name: 'title', title: 'Title', type: 'string', validation: (r) => r.required() }),
            defineField({ name: 'description', title: 'Description', type: 'text', rows: 3 }),
          ],
        }),
      ],
    }),
  ],
  preview: { prepare: () => ({ title: 'About Page' }) },
});
