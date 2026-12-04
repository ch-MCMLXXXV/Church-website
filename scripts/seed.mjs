// One-time: copy the site's built-in content into Sanity so the editor
// starts from the current text. Safe to re-run: it only creates documents
// that don't exist yet and never overwrites an editor's changes.
//
//   node --env-file=.env.local scripts/seed.mjs

import { createClient } from '@sanity/client';
import {
  fallbackAbout,
  fallbackEvents,
  fallbackHome,
  fallbackSettings,
} from '../src/content/fallback.js';

const { NEXT_PUBLIC_SANITY_PROJECT_ID: projectId, NEXT_PUBLIC_SANITY_DATASET: dataset = 'production', SANITY_API_WRITE_TOKEN: token } = process.env;

if (!projectId || !token) {
  console.error('Missing NEXT_PUBLIC_SANITY_PROJECT_ID or SANITY_API_WRITE_TOKEN in .env.local');
  process.exit(1);
}

const client = createClient({ projectId, dataset, token, apiVersion: '2025-10-01', useCdn: false });

// Drop null image placeholders; Sanity stores "no image" as an absent field.
const clean = (obj) => Object.fromEntries(Object.entries(obj).filter(([, v]) => v !== null && v !== ''));

const docs = [
  { _id: 'siteSettings', _type: 'siteSettings', ...clean(fallbackSettings) },
  { _id: 'homePage', _type: 'homePage', ...clean(fallbackHome) },
  { _id: 'aboutPage', _type: 'aboutPage', ...clean(fallbackAbout) },
  ...fallbackEvents.map(({ _id, slug, ...e }) => ({
    _id: _id.replace(/^fb-/, 'event-'),
    _type: 'event',
    ...clean(e),
    slug: { _type: 'slug', current: slug },
  })),
];

const tx = client.transaction();
docs.forEach((d) => tx.createIfNotExists(d));
await tx.commit();
console.log(`Seeded ${docs.length} documents (existing ones were left untouched).`);
