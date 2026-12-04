import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, CalendarPlus, Clock, MapPin, Mic } from 'lucide-react';
import RichText from '@/components/RichText';
import SanityImage from '@/components/SanityImage';
import { DateBadge } from '@/components/EventCard';
import { getEvent, getEvents, getSettings } from '@/sanity/data';
import { isSanityImage, urlFor } from '@/sanity/client';
import { formatEventWhen, isPastEvent } from '@/lib/format';
import { churchName } from '@/content/static';

// Pre-build every known event page at deploy time; events added later are
// built on their first visit and cached after that.
export async function generateStaticParams() {
  const { upcoming, past } = await getEvents();
  return [...upcoming, ...past].map((e) => ({ slug: e.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const event = await getEvent(slug);
  if (!event) return {};
  return {
    title: event.title,
    description: event.summary || `${event.title} at ${churchName}.`,
    openGraph: isSanityImage(event.image)
      ? { images: [{ url: urlFor(event.image).width(1200).height(630).url(), width: 1200, height: 630 }] }
      : undefined,
  };
}

export default async function EventPage({ params }) {
  const { slug } = await params;
  const [event, settings] = await Promise.all([getEvent(slug), getSettings()]);
  if (!event) notFound();

  const { title, start, end, location, speakers, summary, details, image } = event;
  const isPast = isPastEvent(event);

  return (
    <article className='py-16 sm:py-20'>
      <div className='container-page max-w-4xl'>
        <Link href='/events' className='inline-flex items-center gap-2 text-sm font-semibold text-burgundy-700 hover:underline'>
          <ArrowLeft className='size-4' aria-hidden /> All events
        </Link>

        <header className='mt-8 flex gap-6'>
          <DateBadge start={start} className='hidden sm:flex' />
          <div>
            {isPast && <p className='eyebrow text-muted'>Past event</p>}
            <h1 className='text-4xl sm:text-5xl'>{title}</h1>
            {summary && <p className='mt-4 text-xl text-muted'>{summary}</p>}
          </div>
        </header>

        <dl className='card mt-10 grid gap-6 p-6 sm:grid-cols-2 sm:p-8'>
          <Detail icon={Clock} label='When'>{formatEventWhen(start, end)}</Detail>
          <Detail icon={MapPin} label='Where'>
            {location || 'Mt. Lovely Missionary Baptist Church'}
            {settings.address && <span className='block text-sm text-muted'>{settings.address.replace('\n', ', ')}</span>}
          </Detail>
          {speakers?.length > 0 && (
            <Detail icon={Mic} label={`Guest speaker${speakers.length > 1 ? 's' : ''}`} wide>
              <ul className='space-y-1'>
                {speakers.map((s) => <li key={s}>{s}</li>)}
              </ul>
            </Detail>
          )}
          {!isPast && (
            <div className='sm:col-span-2'>
              <a href={googleCalendarLink(event, settings.address)} target='_blank' rel='noopener noreferrer' className='btn btn-outline'>
                <CalendarPlus className='size-4' aria-hidden /> Add to Google Calendar
              </a>
            </div>
          )}
        </dl>

        {image && (
          <div className='relative mt-10 aspect-4/3 overflow-hidden rounded-2xl bg-cream-100'>
            <SanityImage image={image} sizes='(min-width: 896px) 896px, 100vw' fit='contain' />
          </div>
        )}

        <RichText value={details} className='mt-10' />
      </div>
    </article>
  );
}

function Detail({ icon: Icon, label, children, wide }) {
  return (
    <div className={`flex gap-4 ${wide ? 'sm:col-span-2' : ''}`}>
      <div className='grid size-11 shrink-0 place-items-center rounded-full bg-gold-100 text-gold-600'>
        <Icon className='size-5' aria-hidden />
      </div>
      <div>
        <dt className='text-sm font-semibold tracking-wide text-burgundy-700 uppercase'>{label}</dt>
        <dd className='mt-1 text-ink'>{children}</dd>
      </div>
    </div>
  );
}

function googleCalendarLink({ title, start, end, summary }, address) {
  const toGCal = (d) => new Date(d).toISOString().replace(/[-:]|\.\d{3}/g, '');
  const endDate = end || new Date(new Date(start).getTime() + 2 * 3600 * 1000).toISOString();
  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: `${title} – Mt. Lovely`,
    dates: `${toGCal(start)}/${toGCal(endDate)}`,
    details: summary || '',
    location: (address || '').replace('\n', ', '),
  });
  return `https://calendar.google.com/calendar/render?${params}`;
}
