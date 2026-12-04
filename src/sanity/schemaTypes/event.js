import { defineArrayMember, defineField, defineType } from 'sanity';
import { CalendarIcon } from '@sanity/icons/Calendar';

export const event = defineType({
  name: 'event',
  title: 'Event',
  type: 'document',
  icon: CalendarIcon,
  fields: [
    defineField({
      name: 'title',
      title: 'Event Name',
      type: 'string',
      validation: (r) => r.required(),
    }),
    defineField({
      name: 'slug',
      title: 'Web Address',
      type: 'slug',
      description: 'Click "Generate" to create this from the event name.',
      options: { source: 'title', maxLength: 80 },
      validation: (r) => r.required(),
    }),
    defineField({
      name: 'start',
      title: 'Starts',
      type: 'datetime',
      options: { timeStep: 15 },
      validation: (r) => r.required(),
    }),
    defineField({
      name: 'end',
      title: 'Ends (optional)',
      type: 'datetime',
      description: 'For multi-day events like a revival, set this to the last day.',
      options: { timeStep: 15 },
      validation: (r) =>
        r.custom((end, ctx) =>
          end && ctx.document?.start && end < ctx.document.start
            ? 'The end must be after the start.'
            : true,
        ),
    }),
    defineField({
      name: 'location',
      title: 'Location',
      type: 'string',
      placeholder: 'Main Sanctuary',
    }),
    defineField({
      name: 'speakers',
      title: 'Guest Speakers',
      type: 'array',
      description: 'Optional. Add one line per speaker, e.g. "Aug 5 – Rev. Edward Milner".',
      of: [defineArrayMember({ type: 'string' })],
    }),
    defineField({
      name: 'summary',
      title: 'Short Summary',
      type: 'text',
      rows: 2,
      description: 'One or two sentences shown on the events list.',
      validation: (r) => r.max(240),
    }),
    defineField({
      name: 'details',
      title: 'Full Details',
      type: 'richText',
    }),
    defineField({
      name: 'image',
      title: 'Flyer or Photo',
      type: 'image',
      options: { hotspot: true },
      fields: [defineField({ name: 'alt', title: 'Describe the image', type: 'string' })],
    }),
    defineField({
      name: 'featured',
      title: 'Feature on the home page',
      type: 'boolean',
      initialValue: false,
    }),
  ],
  orderings: [
    { title: 'Date (soonest first)', name: 'startAsc', by: [{ field: 'start', direction: 'asc' }] },
    { title: 'Date (newest first)', name: 'startDesc', by: [{ field: 'start', direction: 'desc' }] },
  ],
  preview: {
    select: { title: 'title', start: 'start', media: 'image' },
    prepare: ({ title, start, media }) => ({
      title,
      media,
      subtitle: start
        ? new Date(start).toLocaleString('en-US', {
            dateStyle: 'medium',
            timeStyle: 'short',
            timeZone: 'America/Chicago',
          })
        : 'No date set',
    }),
  },
});
