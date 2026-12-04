import { getEvents } from '@/sanity/data';

// Netlify sets URL to the site's primary address (custom domain once added).
const siteUrl = (process.env.URL || 'http://localhost:3000').replace(/\/$/, '');

export const revalidate = 3600;

export default async function sitemap() {
  const pages = [
    { path: '/', priority: 1, changeFrequency: 'weekly' },
    { path: '/visit', priority: 0.9, changeFrequency: 'monthly' },
    { path: '/about', priority: 0.8, changeFrequency: 'monthly' },
    { path: '/events', priority: 0.8, changeFrequency: 'weekly' },
    { path: '/watch', priority: 0.7, changeFrequency: 'weekly' },
    { path: '/ministries', priority: 0.6, changeFrequency: 'monthly' },
    { path: '/give', priority: 0.5, changeFrequency: 'yearly' },
  ].map(({ path, ...rest }) => ({ url: `${siteUrl}${path}`, ...rest }));

  const { upcoming, past } = await getEvents();
  const events = [...upcoming, ...past].map((e) => ({
    url: `${siteUrl}/events/${e.slug}`,
    lastModified: e._updatedAt ? new Date(e._updatedAt) : undefined,
    changeFrequency: 'monthly',
    priority: upcoming.includes(e) ? 0.7 : 0.3,
  }));

  return [...pages, ...events];
}
