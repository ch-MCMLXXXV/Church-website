export const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || '';
export const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || 'production';
export const apiVersion = '2025-10-01';

// When no project is configured the public site renders the built-in
// fallback content in src/content/fallback.js, so it always works.
export const isSanityConfigured = Boolean(projectId);
