'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X } from 'lucide-react';

export default function MobileMenu({ links, givingUrl }) {
  const pathname = usePathname();
  // Remember which page the menu was opened on; navigating anywhere else
  // closes it automatically.
  const [openOn, setOpenOn] = useState(null);
  const open = openOn === pathname;

  // Close on Escape, and lock page scroll while open.
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === 'Escape' && setOpenOn(null);
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [open]);

  return (
    <div className='lg:hidden'>
      <button
        type='button'
        onClick={() => setOpenOn(open ? null : pathname)}
        aria-expanded={open}
        aria-controls='mobile-menu'
        className='-mr-2 rounded-full p-2 text-navy-900 hover:bg-cream-100'
      >
        <span className='sr-only'>{open ? 'Close menu' : 'Open menu'}</span>
        {open ? <X className='size-7' /> : <Menu className='size-7' />}
      </button>

      <div
        id='mobile-menu'
        hidden={!open}
        className='fixed inset-x-0 top-20 bottom-0 z-40 overflow-y-auto bg-white px-5 pt-4 pb-10'
      >
        <nav aria-label='Mobile' className='flex flex-col divide-y divide-cream-200'>
          {[{ name: 'Home', href: '/' }, ...links].map((l) => {
            const active = l.href === '/' ? pathname === '/' : pathname.startsWith(l.href);
            return (
              <Link
                key={l.href}
                href={l.href}
                aria-current={active ? 'page' : undefined}
                className={`py-4 font-display text-2xl ${active ? 'text-burgundy-700' : 'text-navy-900'}`}
              >
                {l.name}
              </Link>
            );
          })}
        </nav>
        <div className='mt-8 flex flex-col gap-3'>
          <Link href='/visit' className='btn btn-primary'>
            Plan a Visit
          </Link>
          {givingUrl && (
            <a href={givingUrl} target='_blank' rel='noopener noreferrer' className='btn btn-outline'>
              Give Online
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
