import Image from 'next/image';
import Link from 'next/link';
import { Clock, LockKeyhole, MapPin, Phone, Mail } from 'lucide-react';
import { navLinks } from './nav-links';
import SocialIcons from './SocialIcons';
import { mapsLinks, telHref } from '@/lib/format';
import { churchName } from '@/content/static';

export default function SiteFooter({ settings }) {
  const { address, phone, email, officeHours, serviceTimes } = settings;
  return (
    <footer className='bg-navy-950 text-navy-100'>
      <div className='container-page grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr_0.8fr]'>
        <div>
          <div className='flex items-center gap-4'>
            <Image src='/brand/emblem-mark.png' alt='' width={64} height={64} className='size-16 rounded-full bg-white p-0.5' />
            <div>
              <p className='font-display text-2xl text-white'>Mt. Lovely</p>
              <p className='text-xs font-semibold tracking-[0.16em] text-gold-300 uppercase'>Missionary Baptist Church</p>
            </div>
          </div>
          <p className='mt-5 max-w-xs font-display text-lg text-navy-100 italic'>“A People Who Love the Lord”</p>
          <SocialIcons settings={settings} className='mt-6' />
        </div>

        <div>
          <h2 className='font-sans text-sm font-semibold tracking-[0.16em] text-gold-300 uppercase'>Service Times</h2>
          <ul className='mt-4 space-y-3'>
            {serviceTimes.map((s) => (
              <li key={s._key || s.name}>
                <p className='font-semibold text-white'>{s.name}</p>
                <p className='text-sm'>
                  {s.day}s · {s.time}
                </p>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className='font-sans text-sm font-semibold tracking-[0.16em] text-gold-300 uppercase'>Find Us</h2>
          <ul className='mt-4 space-y-3 text-sm'>
            {address && (
              <li className='flex gap-3'>
                <MapPin className='mt-0.5 size-4 shrink-0 text-gold-400' aria-hidden />
                <a href={mapsLinks(address).directions} target='_blank' rel='noopener noreferrer' className='whitespace-pre-line hover:text-white'>
                  {address}
                </a>
              </li>
            )}
            {phone && (
              <li className='flex gap-3'>
                <Phone className='mt-0.5 size-4 shrink-0 text-gold-400' aria-hidden />
                <a href={telHref(phone)} className='hover:text-white'>{phone}</a>
              </li>
            )}
            {email && (
              <li className='flex gap-3'>
                <Mail className='mt-0.5 size-4 shrink-0 text-gold-400' aria-hidden />
                <a href={`mailto:${email}`} className='break-all hover:text-white'>{email}</a>
              </li>
            )}
            {officeHours && (
              <li className='flex gap-3'>
                <Clock className='mt-0.5 size-4 shrink-0 text-gold-400' aria-hidden />
                <span>Office: {officeHours}</span>
              </li>
            )}
          </ul>
        </div>

        <nav aria-label='Footer'>
          <h2 className='font-sans text-sm font-semibold tracking-[0.16em] text-gold-300 uppercase'>Explore</h2>
          <ul className='mt-4 space-y-2'>
            {navLinks.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className='hover:text-white'>{l.name}</Link>
              </li>
            ))}
            <li>
              <Link href='/give' className='hover:text-white'>Give</Link>
            </li>
          </ul>
        </nav>
      </div>
      <div className='border-t border-white/10'>
        <div className='container-page flex flex-col gap-2 py-6 text-sm text-navy-300 sm:flex-row sm:justify-between'>
          <p>© {new Date().getFullYear()} {churchName}. All rights reserved.</p>
          <div className='flex flex-wrap items-center gap-x-5 gap-y-2'>
            <p>Site by Black Lion Technologies LLC</p>
            {/* prefetch={false}: don't download the large admin app for every visitor. */}
            <Link href='/admin' prefetch={false} rel='nofollow' className='inline-flex items-center gap-1.5 text-navy-100 hover:text-white'>
              <LockKeyhole className='size-3.5' aria-hidden />
              Admin Login
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
