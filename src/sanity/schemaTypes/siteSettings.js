import { defineArrayMember, defineField, defineType } from 'sanity';
import { CogIcon } from '@sanity/icons/Cog';

export const siteSettings = defineType({
  name: 'siteSettings',
  title: 'Church Info & Service Times',
  type: 'document',
  icon: CogIcon,
  groups: [
    { name: 'times', title: 'Service Times', default: true },
    { name: 'contact', title: 'Contact & Location' },
    { name: 'links', title: 'Online & Giving' },
    { name: 'banner', title: 'Announcement Banner' },
  ],
  fields: [
    defineField({
      name: 'serviceTimes',
      title: 'Weekly Services',
      description:
        'Shown on the home page, the Visit page and in the footer of every page.',
      type: 'array',
      group: 'times',
      of: [
        defineArrayMember({
          type: 'object',
          name: 'service',
          fields: [
            defineField({
              name: 'name',
              title: 'Name',
              type: 'string',
              placeholder: 'Morning Worship',
              validation: (r) => r.required(),
            }),
            defineField({
              name: 'day',
              title: 'Day',
              type: 'string',
              placeholder: 'Sunday',
              validation: (r) => r.required(),
            }),
            defineField({
              name: 'time',
              title: 'Time',
              type: 'string',
              placeholder: '10:00 AM',
              validation: (r) => r.required(),
            }),
            defineField({
              name: 'note',
              title: 'Note (optional)',
              type: 'string',
              placeholder: 'Communion every 1st Sunday',
            }),
          ],
          preview: {
            select: { name: 'name', day: 'day', time: 'time' },
            prepare: ({ name, day, time }) => ({
              title: name,
              subtitle: [day, time].filter(Boolean).join(' · '),
            }),
          },
        }),
      ],
    }),
    defineField({
      name: 'address',
      title: 'Street Address',
      type: 'text',
      rows: 2,
      group: 'contact',
      description:
        'Two lines, e.g. street on the first line, city/state/ZIP on the second. The map uses this address.',
    }),
    defineField({
      name: 'phone',
      title: 'Phone',
      type: 'string',
      group: 'contact',
    }),
    defineField({
      name: 'email',
      title: 'Email',
      type: 'string',
      group: 'contact',
    }),
    defineField({
      name: 'officeHours',
      title: 'Office Hours',
      type: 'string',
      group: 'contact',
      placeholder: 'Tuesdays, 10:00 AM – 12:00 PM',
    }),
    defineField({
      name: 'facebookUrl',
      title: 'Facebook Page Link',
      type: 'url',
      group: 'links',
    }),
    defineField({
      name: 'youtubeUrl',
      title: 'YouTube Channel Link',
      type: 'url',
      group: 'links',
    }),
    defineField({
      name: 'livestreamUrl',
      title: 'Livestream Link',
      type: 'url',
      group: 'links',
      description:
        'Where people can watch live on Sunday (Facebook Live, YouTube, etc.). Shows a "Watch Live" button.',
    }),
    defineField({
      name: 'givingUrl',
      title: 'Online Giving Link',
      type: 'url',
      group: 'links',
      description:
        'Link to your giving page (Cash App, Tithe.ly, PayPal, etc.). Leave blank to hide the Give button.',
    }),
    defineField({
      name: 'givingNote',
      title: 'Giving Note',
      type: 'text',
      rows: 2,
      group: 'links',
      description: 'Optional, e.g. other ways to give or a mailing address for checks.',
    }),
    defineField({
      name: 'announcement',
      title: 'Announcement Banner',
      type: 'object',
      group: 'banner',
      description: 'A thin bar across the top of every page. Great for weather closings or big events.',
      fields: [
        defineField({ name: 'enabled', title: 'Show the banner', type: 'boolean', initialValue: false }),
        defineField({ name: 'text', title: 'Message', type: 'string' }),
        defineField({ name: 'linkText', title: 'Link text (optional)', type: 'string', placeholder: 'Learn more' }),
        defineField({ name: 'linkUrl', title: 'Link (optional)', type: 'string', description: 'A full web address, or a page on this site like /events' }),
      ],
    }),
  ],
  preview: { prepare: () => ({ title: 'Church Info & Service Times' }) },
});
