import Link from 'next/link';
import { HandHeart } from 'lucide-react';
import PageHeader from '@/components/PageHeader';
import { getSettings } from '@/sanity/data';

export const metadata = {
  title: 'Give',
  description: 'Support the ministry of Mt. Lovely Missionary Baptist Church with your tithes and offerings.',
};

export default async function GivePage() {
  const { givingUrl, givingNote } = await getSettings();
  return (
    <>
      <PageHeader eyebrow='Tithes & Offerings' title='Give' image='/pulpit.jpg' />
      <section className='py-24'>
        <div className='container-page max-w-3xl text-center'>
          <HandHeart className='mx-auto size-14 text-gold-500' strokeWidth={1.25} aria-hidden />
          <blockquote className='mt-6 font-display text-2xl text-navy-900 italic sm:text-3xl'>
            “Each of you should give what you have decided in your heart to give, not reluctantly or under compulsion, for God loves a cheerful giver.”
          </blockquote>
          <p className='mt-3 text-sm font-semibold tracking-wide text-burgundy-700 uppercase'>2 Corinthians 9:7</p>
          <p className='mx-auto mt-10 max-w-xl text-lg text-ink/80'>
            Your faithful giving supports the preaching of the gospel, Christian education, care for the sick and shut-in, and our work in the community.
          </p>
          <div className='mt-8 flex flex-wrap justify-center gap-4'>
            {givingUrl ? (
              <a href={givingUrl} target='_blank' rel='noopener noreferrer' className='btn btn-primary'>Give Online</a>
            ) : (
              <p className='card px-6 py-4 text-ink/80'>You can give in person during any of our Sunday services.</p>
            )}
          </div>
          {givingNote && <p className='mx-auto mt-8 max-w-xl whitespace-pre-line text-muted'>{givingNote}</p>}
          <p className='mt-10 text-sm text-muted'>
            Questions about giving? <Link href='/visit#contact' className='font-semibold text-burgundy-700 hover:underline'>Contact us</Link>.
          </p>
        </div>
      </section>
    </>
  );
}
