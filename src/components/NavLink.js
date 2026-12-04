'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function NavLink({ href, children }) {
  const pathname = usePathname();
  const active = pathname === href || pathname.startsWith(`${href}/`);
  return (
    <Link
      href={href}
      aria-current={active ? 'page' : undefined}
      className={`relative rounded-full px-4 py-2 font-semibold transition-colors ${
        active ? 'text-burgundy-700' : 'text-navy-900 hover:text-burgundy-700'
      }`}
    >
      {children}
      {active && <span className='absolute inset-x-4 -bottom-0.5 h-0.5 rounded-full bg-gold-400' />}
    </Link>
  );
}
