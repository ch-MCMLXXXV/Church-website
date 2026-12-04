import Image from 'next/image';
import Link from 'next/link';
import { navLinks } from './nav-links';
import NavLink from './NavLink';
import MobileMenu from './MobileMenu';

export default function SiteHeader({ settings }) {
  const { givingUrl } = settings;
  return (
    <header className='sticky top-0 z-40 border-b border-cream-200/80 bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/85'>
      <div className='container-page flex h-20 items-center justify-between gap-6'>
        <Link href='/' className='flex items-center gap-3' aria-label='Mt. Lovely Missionary Baptist Church, home'>
          <Image src='/brand/emblem-mark.png' alt='' width={52} height={52} priority className='size-12 sm:size-13' />
          <span className='leading-tight'>
            <span className='block font-display text-xl font-semibold text-navy-900 sm:text-2xl'>Mt. Lovely</span>
            <span className='block text-[0.7rem] font-semibold tracking-[0.16em] text-burgundy-700 uppercase sm:text-xs'>
              Missionary Baptist Church
            </span>
          </span>
        </Link>

        <nav aria-label='Main' className='hidden items-center gap-1 lg:flex'>
          {navLinks.map((l) => (
            <NavLink key={l.href} href={l.href}>
              {l.name}
            </NavLink>
          ))}
        </nav>

        <div className='hidden items-center gap-3 lg:flex'>
          {givingUrl && (
            <a href={givingUrl} target='_blank' rel='noopener noreferrer' className='btn btn-outline px-5 py-2.5'>
              Give
            </a>
          )}
          <Link href='/visit' className='btn btn-primary px-5 py-2.5'>
            Plan a Visit
          </Link>
        </div>

        <MobileMenu links={navLinks} givingUrl={givingUrl} />
      </div>
    </header>
  );
}
