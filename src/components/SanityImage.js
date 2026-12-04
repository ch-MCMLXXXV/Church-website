import Image from 'next/image';
import { isSanityImage, urlFor } from '@/sanity/client';

/**
 * Renders an image uploaded in the admin panel, or a local fallback photo
 * from /public when the editor hasn't uploaded one.
 * Always used with `fill`, so the parent needs a size and `relative`.
 */
export default function SanityImage({ image, fallback, alt = '', sizes = '100vw', width = 1600, aspect, className = '', priority }) {
  let src = fallback;
  if (isSanityImage(image)) {
    let b = urlFor(image).width(width);
    if (aspect) b = b.height(Math.round(width / aspect));
    src = b.url();
  }
  if (!src) return null;
  return (
    <Image
      src={src}
      alt={image?.alt || alt}
      fill
      sizes={sizes}
      priority={priority}
      className={`object-cover ${className}`}
    />
  );
}
