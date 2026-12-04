import { createClient } from 'next-sanity';
import { createImageUrlBuilder } from '@sanity/image-url';
import { apiVersion, dataset, isSanityConfigured, projectId } from './env';

export const client = isSanityConfigured
  ? createClient({ projectId, dataset, apiVersion, useCdn: true, perspective: 'published' })
  : null;

const builder = isSanityConfigured ? createImageUrlBuilder({ projectId, dataset }) : null;

/** Build a CDN URL for a Sanity image (respects the editor's hotspot/crop). */
export function urlFor(source) {
  return builder.image(source).auto('format').fit('crop');
}

export const isSanityImage = (img) => Boolean(img && typeof img === 'object' && img.asset);
