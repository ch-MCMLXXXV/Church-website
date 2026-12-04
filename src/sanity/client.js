import { createClient } from 'next-sanity';
import { createImageUrlBuilder } from '@sanity/image-url';
import { apiVersion, dataset, isSanityConfigured, projectId } from './env';

// useCdn: false: Next.js already caches every page, and Sanity's API CDN can
// briefly serve the previous version right after a publish, which would get
// re-cached when the webhook triggers a refresh.
export const client = isSanityConfigured
  ? createClient({ projectId, dataset, apiVersion, useCdn: false, perspective: 'published' })
  : null;

const builder = isSanityConfigured ? createImageUrlBuilder({ projectId, dataset }) : null;

/** Build a CDN URL for a Sanity image (respects the editor's hotspot/crop). */
export function urlFor(source) {
  return builder.image(source).auto('format').fit('crop');
}

export const isSanityImage = (img) => Boolean(img && typeof img === 'object' && img.asset);
