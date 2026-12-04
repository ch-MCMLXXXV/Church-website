import Link from 'next/link';
import { isInternalHref } from '@/lib/format';

/** Editors can enter either "/events" or a full URL; handle both. */
export default function SmartLink({ href, children, ...props }) {
  if (isInternalHref(href)) {
    return (
      <Link href={href} {...props}>
        {children}
      </Link>
    );
  }
  return (
    <a href={href} target='_blank' rel='noopener noreferrer' {...props}>
      {children}
    </a>
  );
}
