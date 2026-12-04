import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, MapPin, Radio } from 'lucide-react';
import SanityImage from '@/components/SanityImage';
import RichText from '@/components/RichText';
import SectionHeading from '@/components/SectionHeading';
import ServiceTimes from '@/components/ServiceTimes';
import EventCard from '@/components/EventCard';
import VideoEmbed from '@/components/VideoEmbed';
import { getAbout, getEvents, getHome, getSermons, getSettings } from '@/sanity/data';
import { ministries } from '@/content/static';
import { formatPlainDate, mapsLinks } from '@/lib/format';

export default async function HomePage() {
  const [home, settings, about, { upcoming }, sermons] = await Promise.all([
    getHome(),
    getSettings(),
    getAbout(),
    getEvents(),
    getSermons(),
  ]);
  const events = [...upcoming].sort((a, b) => Number(!!b.featured) - Number(!!a.featured)).slice(0, 3);
  const latestSermon = sermons[0];

  return (
    <>
      {/* Hero */}
      <section className='relative isolate -mt-px flex min-h-[min(80vh,760px)] items-center overflow-hidden bg-navy-950'>
        <SanityImage image={home.heroImage} fallback='/church.jpg' alt='Members worshiping at Mt. Lovely' priority className='-z-20' width={2400} />
        <div className='absolute inset-0 -z-10 bg-linear-to-r from-navy-950/90 via-navy-950/65 to-navy-950/20' />
        <div className='absolute inset-x-0 bottom-0 -z-10 h-40 bg-linear-to-t from-navy-950/60 to-transparent' />
        <div className='container-page py-24'>
          <div className='max-w-2xl'>
            <p className='eyebrow text-gold-300'>Mt. Lovely Missionary Baptist Church · Camp Hill, AL</p>
            <h1 className='mt-4 text-5xl leading-[1.05] text-white sm:text-6xl lg:text-7xl'>{home.heroHeading}</h1>
            {home.heroSubheading && <p className='mt-6 max-w-xl text-xl text-navy-50/90'>{home.heroSubheading}</p>}
            <div className='mt-10 flex flex-wrap gap-4'>
              <Link href='/visit' className='btn btn-gold'>
                Plan Your Visit <ArrowRight className='size-4' aria-hidden />
              </Link>
              {settings.livestreamUrl ? (
                <a href={settings.livestreamUrl} target='_blank' rel='noopener noreferrer' className='btn btn-outline-light'>
                  <Radio className='size-4' aria-hidden /> Watch Live
                </a>
              ) : (
                <Link href='/about' className='btn btn-outline-light'>
                  Our Story
                </Link>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Service times */}
      <section aria-labelledby='times-heading' className='relative z-10 -mt-16'>
        <div className='container-page'>
          <h2 id='times-heading' className='sr-only'>Service times</h2>
          <ServiceTimes services={settings.serviceTimes} />
        </div>
      </section>

      {/* Welcome */}
      <section className='py-24'>
        <div className='container-page grid items-center gap-14 lg:grid-cols-2'>
          <div className='relative'>
            <div className='relative aspect-4/5 overflow-hidden rounded-3xl sm:aspect-4/3 lg:aspect-4/5'>
              <SanityImage image={home.welcomeImage} fallback='/worship.jpg' alt='The sanctuary at Mt. Lovely' sizes='(min-width: 1024px) 50vw, 100vw' width={1200} />
            </div>
            <div className='absolute -right-3 -bottom-8 hidden w-56 rounded-2xl bg-white p-5 shadow-xl sm:block'>
              <p className='font-display text-5xl text-burgundy-700'>130+</p>
              <p className='mt-1 text-sm font-semibold text-muted'>years of worship &amp; service in Camp Hill</p>
            </div>
          </div>
          <div>
            <p className='eyebrow'>Welcome Home</p>
            <h2 className='mt-3 text-4xl sm:text-5xl'>{home.welcomeHeading}</h2>
            <RichText value={home.welcomeBody} className='mt-6' />
            <div className='mt-8 flex items-center gap-4 rounded-2xl border border-cream-200 bg-cream-100/60 p-4'>
              <div className='relative size-16 shrink-0 overflow-hidden rounded-full'>
                <SanityImage image={about.pastorPhoto} fallback='/harris2.jpg' alt={about.pastorName} sizes='64px' width={160} aspect={1} />
              </div>
              <div>
                <p className='font-display text-lg text-navy-900'>{about.pastorName}</p>
                <p className='text-sm text-muted'>{about.pastorTitle}</p>
              </div>
              <Link href='/about#pastor' className='ml-auto hidden text-sm font-semibold text-burgundy-700 hover:underline sm:inline'>
                A letter from our Pastor →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Events */}
      <section className='bg-cream-100 py-24'>
        <div className='container-page'>
          <div className='flex flex-wrap items-end justify-between gap-6'>
            <SectionHeading eyebrow="What's Happening" title='Upcoming Events' align='left' />
            <Link href='/events' className='btn btn-outline'>
              All events <ArrowRight className='size-4' aria-hidden />
            </Link>
          </div>
          {events.length ? (
            <div className='mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3'>
              {events.map((e) => (
                <EventCard key={e._id} event={e} />
              ))}
            </div>
          ) : (
            <p className='card mt-12 p-8 text-center text-muted'>
              New events are coming soon. In the meantime, we&apos;d love to see you on Sunday!
            </p>
          )}
        </div>
      </section>

      {/* Latest sermon */}
      {latestSermon && (
        <section className='py-24'>
          <div className='container-page grid items-center gap-12 lg:grid-cols-[1.4fr_1fr]'>
            <VideoEmbed url={latestSermon.videoUrl} title={latestSermon.title} />
            <div>
              <p className='eyebrow'>Latest Message</p>
              <h2 className='mt-3 text-4xl'>{latestSermon.title}</h2>
              <p className='mt-3 text-muted'>
                {[formatPlainDate(latestSermon.date), latestSermon.speaker, latestSermon.scripture].filter(Boolean).join(' · ')}
              </p>
              {latestSermon.description && <p className='mt-5 text-ink/80'>{latestSermon.description}</p>}
              <Link href='/watch' className='btn btn-primary mt-8'>
                More sermons <ArrowRight className='size-4' aria-hidden />
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* Ministries */}
      <section className={`py-24 ${latestSermon ? 'bg-cream-100' : ''}`}>
        <div className='container-page'>
          <SectionHeading eyebrow='Get Connected' title='There’s a Place for You' intro='From Sunday School to the Usher Board, our ministries are how we grow together and serve one another.' />
          <div className='mt-14 grid gap-6 sm:grid-cols-3'>
            {ministries.filter((m) => m.photo).slice(0, 3).map((m) => (
              <Link key={m.name} href='/ministries' className='group relative isolate block aspect-4/5 overflow-hidden rounded-2xl'>
                <Image src={m.photo} alt='' fill sizes='(min-width: 640px) 33vw, 100vw' className='-z-10 object-cover transition-transform duration-700 group-hover:scale-105' />
                <div className='absolute inset-0 -z-10 bg-linear-to-t from-navy-950/90 via-navy-950/20 to-transparent' />
                <div className='absolute inset-x-0 bottom-0 p-6'>
                  <h3 className='text-2xl text-white'>{m.name}</h3>
                  <span className='mt-1 inline-flex items-center gap-1 text-sm font-semibold text-gold-300'>
                    Learn more <ArrowRight className='size-4 transition-transform group-hover:translate-x-1' aria-hidden />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Visit CTA */}
      <section className='relative isolate overflow-hidden bg-burgundy-800'>
        <Image src='/pulpit2.jpg' alt='' fill sizes='100vw' className='-z-10 object-cover opacity-15' />
        <div className='container-page flex flex-col items-start justify-between gap-8 py-20 lg:flex-row lg:items-center'>
          <div>
            <h2 className='text-4xl text-white sm:text-5xl'>We saved you a seat.</h2>
            {settings.address && (
              <p className='mt-4 flex items-start gap-2 text-lg text-burgundy-100'>
                <MapPin className='mt-1 size-5 shrink-0 text-gold-300' aria-hidden />
                <span className='whitespace-pre-line'>{settings.address.replace('\n', ', ')}</span>
              </p>
            )}
          </div>
          <div className='flex flex-wrap gap-4'>
            <Link href='/visit' className='btn btn-gold'>Plan Your Visit</Link>
            <a href={mapsLinks(settings.address).directions} target='_blank' rel='noopener noreferrer' className='btn btn-outline-light'>
              Get Directions
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
