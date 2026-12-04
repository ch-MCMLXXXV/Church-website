import { defineField, defineType } from 'sanity';
import { PlayIcon } from '@sanity/icons/Play';

export const sermon = defineType({
  name: 'sermon',
  title: 'Sermon',
  type: 'document',
  icon: PlayIcon,
  fields: [
    defineField({
      name: 'title',
      title: 'Sermon Title',
      type: 'string',
      validation: (r) => r.required(),
    }),
    defineField({
      name: 'date',
      title: 'Date Preached',
      type: 'date',
      validation: (r) => r.required(),
    }),
    defineField({
      name: 'speaker',
      title: 'Preacher',
      type: 'string',
      placeholder: 'Rev. Dr. Bernard Harris',
    }),
    defineField({
      name: 'scripture',
      title: 'Scripture',
      type: 'string',
      placeholder: 'John 3:16-17',
    }),
    defineField({
      name: 'videoUrl',
      title: 'Video Link',
      type: 'url',
      description:
        'Paste the link to the YouTube video or Facebook video. YouTube videos play right on the website.',
      validation: (r) => r.required(),
    }),
    defineField({
      name: 'description',
      title: 'Description (optional)',
      type: 'text',
      rows: 3,
    }),
  ],
  orderings: [{ title: 'Newest first', name: 'dateDesc', by: [{ field: 'date', direction: 'desc' }] }],
  preview: {
    select: { title: 'title', date: 'date', speaker: 'speaker' },
    prepare: ({ title, date, speaker }) => ({
      title,
      subtitle: [date, speaker].filter(Boolean).join(' · '),
    }),
  },
});
