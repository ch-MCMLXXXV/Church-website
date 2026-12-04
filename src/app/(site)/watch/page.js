import Link from 'next/link';
import { Radio } from 'lucide-react';
import PageHeader from '@/components/PageHeader';
import SermonCard from '@/components/SermonCard';
import VideoEmbed from '@/components/VideoEmbed';
import { getSermons, getSettings } from '@/sanity/data';
import { formatPlainDate } from '@/lib/format';

export const metadata = {
  title: 'Watch',
  description: 'Watch Sunday worship live and catch up on recent sermons from Mt. Lovely Missionary Baptist Church.',
};

export default async function WatchPage() {
  const [sermons, settings] = await Promise.all([getSermons(), getSettings()]);
  const [latest, ...rest] = sermons;
  const worship = settings.serviceTimes.find((s) => /worship/i.test(s.name)) || settings.serviceTimes[0];

  return (
    <>
      <PageHeader eyebrow='Sermons & Livestream' title='Watch & Listen' intro='Can’t make it in person? Worship with us online, or catch up on a message you missed.' image='/pulpit2.jpg' />

      {(settings.livestreamUrl || settings.youtubeUrl || settings.facebookUrl) && (
        <section className='border-b border-cream-200 bg-white'>
          <div className='container-page flex flex-col items-center justify-between gap-6 py-10 text-center md:flex-row md:text-left'>
            <div className='flex items-center gap-4'>
              <span className='relative flex size-3'>
                <span className='absolute inline-flex size-full animate-ping rounded-full bg-burgundy-600 opacity-60' />
                <span className='relative inline-flex size-3 rounded-full bg-burgundy-600' />
              </span>
              <p className='text-lg'>
                <strong className='font-semibold text-navy-900'>Join us live</strong>
                {worship && <> {worship.day}s at {worship.time}</>}
              </p>
            </div>
            <div className='flex flex-wrap justify-center gap-3'>
              {settings.livestreamUrl && (
                <a href={settings.livestreamUrl} target='_blank' rel='noopener noreferrer' className='btn btn-primary'>
                  <Radio className='size-4' aria-hidden /> Watch Live
                </a>
              )}
              {settings.youtubeUrl && <a href={settings.youtubeUrl} target='_blank' rel='noopener noreferrer' className='btn btn-outline'>YouTube</a>}
              {settings.facebookUrl && <a href={settings.facebookUrl} target='_blank' rel='noopener noreferrer' className='btn btn-outline'>Facebook</a>}
            </div>
          </div>
        </section>
      )}

      <section className='py-24'>
        <div className='container-page'>
          {latest ? (
            <>
              <div className='grid items-start gap-10 lg:grid-cols-[1.6fr_1fr]'>
                <VideoEmbed url={latest.videoUrl} title={latest.title} />
                <div>
                  <p className='eyebrow'>Latest Message</p>
                  <h2 className='mt-3 text-4xl'>{latest.title}</h2>
                  <p className='mt-3 text-muted'>{[formatPlainDate(latest.date), latest.speaker, latest.scripture].filter(Boolean).join(' · ')}</p>
                  {latest.description && <p className='mt-5 text-ink/80'>{latest.description}</p>}
                </div>
              </div>
              {rest.length > 0 && (
                <>
                  <h2 className='mt-24 text-3xl'>Past Sermons</h2>
                  <div className='mt-8 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3'>
                    {rest.map((s) => <SermonCard key={s._id} sermon={s} />)}
                  </div>
                </>
              )}
            </>
          ) : (
            <div className='card mx-auto max-w-2xl p-10 text-center'>
              <h2 className='text-3xl'>Sermons coming soon</h2>
              <p className='mt-3 text-muted'>We&apos;re getting our sermon library ready. Until then, we&apos;d love to worship with you in person.</p>
              <Link href='/visit' className='btn btn-primary mt-6'>Plan a Visit</Link>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
