import NextImage from 'next/image';
import { Image as SanityCdnImage } from 'next-sanity/image';
import { isSanityImage } from '@/sanity/client';
import { dataset, projectId } from '@/sanity/env';

/**
 * Renders an image uploaded in the admin panel, or a local fallback photo
 * from /public when the editor hasn't uploaded one.
 *
 * Uploaded images are requested straight from Sanity's image CDN at the
 * exact width each screen needs (no second resize on Netlify), and the
 * editor's hotspot sets the focal point.
 *
 * Always uses `fill`, so the parent needs a size and `relative`.
 */
export default function SanityImage({ image, fallback, alt = '', sizes = '100vw', className = '', fit = 'cover', preload }) {
  const fitClass = fit === 'contain' ? 'object-contain' : 'object-cover';
  const shared = { alt: image?.alt || alt, fill: true, sizes, preload, className: `${fitClass} ${className}` };
  if (isSanityImage(image)) {
    return <SanityCdnImage src={image} projectId={projectId} dataset={dataset} {...shared} />;
  }
  if (!fallback) return null;
  return <NextImage src={fallback} {...shared} />;
}
