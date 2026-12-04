'use client';

import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X } from 'lucide-react';

export default function MobileMenu({ links, givingUrl }) {
  const pathname = usePathname();
  // Remember which page the menu was opened on; navigating anywhere else
  // closes it automatically.
  const [openOn, setOpenOn] = useState(null);
  const open = openOn === pathname;
  const close = () => setOpenOn(null);
  const openButton = useRef(null);
  const closeButton = useRef(null);

  // While open: close on Escape, lock page scroll, move focus into the menu,
  // and return it to the menu button afterwards.
  useEffect(() => {
    if (!open) return;
    const trigger = openButton.current;
    const onKey = (e) => e.key === 'Escape' && setOpenOn(null);
    document.addEventListener('keydown', onKey);
    document.documentElement.style.overflow = 'hidden';
    closeButton.current?.focus();
    return () => {
      document.removeEventListener('keydown', onKey);
      document.documentElement.style.overflow = '';
      trigger?.focus();
    };
  }, [open]);

  return (
    <div className='lg:hidden'>
      <button
        ref={openButton}
        type='button'
        onClick={() => setOpenOn(pathname)}
        aria-expanded={open}
        aria-controls='mobile-menu'
        className='-mr-2 rounded-full p-2 text-navy-900 hover:bg-cream-100'
      >
        <span className='sr-only'>Open menu</span>
        <Menu className='size-7' aria-hidden />
      </button>

      {/* Rendered at the end of <body>, not inside the header: the header's
          backdrop blur would otherwise trap this fixed panel inside its 80px
          height. */}
      {open &&
        createPortal(
          <div
            id='mobile-menu'
            role='dialog'
            aria-modal='true'
            aria-label='Site menu'
            className='fixed inset-0 z-50 flex flex-col overflow-y-auto overscroll-contain bg-white lg:hidden'
          >
            <div className='container-page flex h-20 shrink-0 items-center justify-between border-b border-cream-200'>
              <Link href='/' onClick={close} className='flex items-center gap-3'>
                <Image src='/brand/emblem-mark.png' alt='' width={48} height={48} className='size-12' />
                <span className='font-display text-xl font-semibold text-navy-900'>Mt. Lovely</span>
              </Link>
              <button
                ref={closeButton}
                type='button'
                onClick={close}
                className='-mr-2 rounded-full p-2 text-navy-900 hover:bg-cream-100'
              >
                <span className='sr-only'>Close menu</span>
                <X className='size-7' aria-hidden />
              </button>
            </div>

            <div className='container-page flex-1 pt-4 pb-[max(2.5rem,env(safe-area-inset-bottom))]'>
              <nav aria-label='Mobile' className='flex flex-col divide-y divide-cream-200'>
                {[{ name: 'Home', href: '/' }, ...links].map((l) => {
                  const active = l.href === '/' ? pathname === '/' : pathname.startsWith(l.href);
                  return (
                    <Link
                      key={l.href}
                      href={l.href}
                      onClick={close}
                      aria-current={active ? 'page' : undefined}
                      className={`py-4 font-display text-2xl ${active ? 'text-burgundy-700' : 'text-navy-900'}`}
                    >
                      {l.name}
                    </Link>
                  );
                })}
              </nav>
              <div className='mt-8 flex flex-col gap-3'>
                <Link href='/visit' onClick={close} className='btn btn-primary'>
                  Plan a Visit
                </Link>
                {givingUrl && (
                  <a href={givingUrl} target='_blank' rel='noopener noreferrer' className='btn btn-outline'>
                    Give Online
                  </a>
                )}
              </div>
            </div>
          </div>,
          document.body,
        )}
    </div>
  );
}
