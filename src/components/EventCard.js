import Link from 'next/link';
import { ArrowRight, Clock, MapPin } from 'lucide-react';
import { eventDateParts, formatEventWhen } from '@/lib/format';
import SanityImage from './SanityImage';

export function DateBadge({ start, className = '' }) {
  const { month, day } = eventDateParts(start);
  return (
    <div className={`flex w-16 shrink-0 flex-col items-center rounded-xl bg-navy-900 py-2 text-white ${className}`}>
      <span className='text-xs font-semibold tracking-widest text-gold-300 uppercase'>{month}</span>
      <span className='font-display text-3xl leading-none'>{day}</span>
    </div>
  );
}

export default function EventCard({ event, past = false }) {
  const { title, slug, start, end, location, summary, speakers, image } = event;
  return (
    <article className={`card group relative flex flex-col overflow-hidden transition-shadow hover:shadow-lg ${past ? 'opacity-80' : ''}`}>
      {image && (
        <div className='relative aspect-16/9 bg-cream-100'>
          <SanityImage image={image} sizes='(min-width: 1024px) 33vw, 100vw' width={800} aspect={16 / 9} />
        </div>
      )}
      <div className='flex flex-1 gap-5 p-6'>
        <DateBadge start={start} />
        <div className='flex min-w-0 flex-1 flex-col'>
          <h3 className='text-xl leading-snug'>
            <Link href={`/events/${slug}`} className='after:absolute after:inset-0 hover:text-burgundy-700'>
              {title}
            </Link>
          </h3>
          <p className='mt-2 flex items-start gap-2 text-sm text-muted'>
            <Clock className='mt-0.5 size-4 shrink-0' aria-hidden />
            {formatEventWhen(start, end)}
          </p>
          {location && (
            <p className='mt-1 flex items-start gap-2 text-sm text-muted'>
              <MapPin className='mt-0.5 size-4 shrink-0' aria-hidden />
              {location}
            </p>
          )}
          {summary && <p className='mt-3 text-ink/80'>{summary}</p>}
          {!summary && speakers?.length > 0 && (
            <p className='mt-3 text-ink/80'>Guest speaker{speakers.length > 1 ? 's' : ''}: {speakers.join(', ')}</p>
          )}
          <span className='mt-auto inline-flex items-center gap-1 pt-4 text-sm font-semibold text-burgundy-700'>
            Details <ArrowRight className='size-4 transition-transform group-hover:translate-x-1' aria-hidden />
          </span>
        </div>
      </div>
    </article>
  );
}
