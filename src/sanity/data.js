import 'server-only';
import { cache } from 'react';
import { defineQuery } from 'next-sanity';
import { client } from './client';
import {
  fallbackAbout,
  fallbackEvents,
  fallbackHome,
  fallbackSermons,
  fallbackSettings,
} from '@/content/fallback';
import { isPastEvent } from '@/lib/format';

// Publishing in the admin panel refreshes the site within seconds through
// the webhook (/api/revalidate). This timer is only a safety net in case a
// webhook call is missed, so it can be long and save Sanity API requests.
export const CACHE_TAG = 'sanity';
const REVALIDATE_SECONDS = 300;

async function fetchSanity(query, params = {}) {
  if (!client) return null;
  try {
    return await client.fetch(query, params, {
      next: { revalidate: REVALIDATE_SECONDS, tags: [CACHE_TAG] },
    });
  } catch (err) {
    console.error('[sanity] fetch failed, using fallback content:', err.message);
    return null;
  }
}

const isEmpty = (v) =>
  v === null || v === undefined || v === '' || (Array.isArray(v) && v.length === 0);

/** Sanity values win; any field left blank falls back to the built-in text. */
function withFallback(doc, fallback) {
  if (!doc) return fallback;
  const out = { ...fallback };
  for (const [key, value] of Object.entries(doc)) {
    if (!isEmpty(value)) out[key] = value;
  }
  return out;
}

const settingsQuery = defineQuery(`*[_id == "siteSettings"][0]`);
const homeQuery = defineQuery(`*[_id == "homePage"][0]`);
const aboutQuery = defineQuery(`*[_id == "aboutPage"][0]`);

// Lists leave out `details` (full rich text): only the event's own page shows it.
const eventCardFields = `_id, _updatedAt, title, "slug": slug.current, start, end, location, speakers, summary, image, featured`;
const eventsQuery = defineQuery(`*[_type == "event" && defined(slug.current) && defined(start)] | order(start asc) [0...300] { ${eventCardFields} }`);
const eventQuery = defineQuery(`*[_type == "event" && slug.current == $slug][0] { ${eventCardFields}, details }`);

const sermonFields = `_id, title, date, speaker, scripture, videoUrl, description`;
const sermonsQuery = defineQuery(`*[_type == "sermon" && defined(videoUrl)] | order(date desc) [0...200] { ${sermonFields} }`);
const latestSermonQuery = defineQuery(`*[_type == "sermon" && defined(videoUrl)] | order(date desc) [0] { ${sermonFields} }`);

// Each getter is wrapped in React's cache(), so when the layout, the page and
// generateMetadata all ask for the same data during one render, Sanity is
// queried once.

export const getSettings = cache(async () => {
  const doc = await fetchSanity(settingsQuery);
  const merged = withFallback(doc, fallbackSettings);
  merged.announcement = { ...fallbackSettings.announcement, ...(doc?.announcement || {}) };
  return merged;
});

export const getHome = cache(async () => withFallback(await fetchSanity(homeQuery), fallbackHome));

export const getAbout = cache(async () => withFallback(await fetchSanity(aboutQuery), fallbackAbout));

/** All events, split into upcoming (soonest first) and past (newest first). */
export const getEvents = cache(async () => {
  const fromSanity = await fetchSanity(eventsQuery);
  const all = fromSanity ?? fallbackEvents;
  const now = Date.now();
  const t = (e) => new Date(e.start).getTime();
  const upcoming = all.filter((e) => !isPastEvent(e, now)).sort((a, b) => t(a) - t(b));
  const past = all.filter((e) => isPastEvent(e, now)).sort((a, b) => t(b) - t(a));
  return { upcoming, past };
});

export const getEvent = cache(async (slug) => {
  if (!client) return fallbackEvents.find((e) => e.slug === slug) ?? null;
  return fetchSanity(eventQuery, { slug });
});

export const getSermons = cache(async () => (await fetchSanity(sermonsQuery)) ?? fallbackSermons);

/** Just the newest sermon, for the home page. */
export const getLatestSermon = cache(async () => {
  if (!client) return fallbackSermons[0] ?? null;
  return fetchSanity(latestSermonQuery);
});
