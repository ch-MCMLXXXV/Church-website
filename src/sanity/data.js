import 'server-only';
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

// Pages are cached and refreshed at most every 60s; publishing in the
// admin panel also triggers an instant refresh through /api/revalidate.
export const CACHE_TAG = 'sanity';
const REVALIDATE_SECONDS = 60;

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

const eventFields = `_id, _updatedAt, title, "slug": slug.current, start, end, location, speakers, summary, details, image, featured`;
const eventsQuery = defineQuery(`*[_type == "event" && defined(slug.current) && defined(start)] | order(start asc) [0...300] { ${eventFields} }`);
const eventQuery = defineQuery(`*[_type == "event" && slug.current == $slug][0] { ${eventFields} }`);

const sermonsQuery = defineQuery(`*[_type == "sermon" && defined(videoUrl)] | order(date desc) [0...200] { _id, title, date, speaker, scripture, videoUrl, description }`);

export async function getSettings() {
  const doc = await fetchSanity(settingsQuery);
  const merged = withFallback(doc, fallbackSettings);
  merged.announcement = { ...fallbackSettings.announcement, ...(doc?.announcement || {}) };
  return merged;
}

export async function getHome() {
  return withFallback(await fetchSanity(homeQuery), fallbackHome);
}

export async function getAbout() {
  return withFallback(await fetchSanity(aboutQuery), fallbackAbout);
}

/** All events, split into upcoming (soonest first) and past (newest first). */
export async function getEvents() {
  const fromSanity = await fetchSanity(eventsQuery);
  const all = fromSanity ?? fallbackEvents;
  const now = Date.now();
  const t = (e) => new Date(e.start).getTime();
  const upcoming = all.filter((e) => !isPastEvent(e, now)).sort((a, b) => t(a) - t(b));
  const past = all.filter((e) => isPastEvent(e, now)).sort((a, b) => t(b) - t(a));
  return { upcoming, past };
}

export async function getEvent(slug) {
  if (!client) return fallbackEvents.find((e) => e.slug === slug) ?? null;
  return fetchSanity(eventQuery, { slug });
}

export async function getSermons() {
  return (await fetchSanity(sermonsQuery)) ?? fallbackSermons;
}
