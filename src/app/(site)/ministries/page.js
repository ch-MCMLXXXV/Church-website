import Image from 'next/image';
import Link from 'next/link';
import { Users } from 'lucide-react';
import PageHeader from '@/components/PageHeader';
import { ministries } from '@/content/static';

export const metadata = {
  title: 'Ministries',
  description: 'Deacons, Ushers, Sunday School, Bible Study and more. Find your place to serve at Mt. Lovely.',
};

export default function MinistriesPage() {
  return (
    <>
      <PageHeader
        eyebrow='Get Connected'
        title='Our Ministries'
        intro='Our auxiliaries carry out the work of the church every week. Each one is a way to grow in faith and serve the Lord alongside your church family.'
        image='/ushers.jpg'
      />
      <section className='py-24'>
        <div className='container-page grid gap-8 md:grid-cols-2 lg:grid-cols-3'>
          {ministries.map((m) => (
            <article key={m.name} className='card overflow-hidden'>
              <div className='relative aspect-3/2 bg-gold-100'>
                {m.photo ? (
                  <Image src={m.photo} alt={m.name} fill sizes='(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw' className='object-cover' />
                ) : (
                  <div className='grid size-full place-items-center bg-linear-to-br from-gold-100 to-cream-200'>
                    <Users className='size-14 text-gold-500' strokeWidth={1.25} aria-hidden />
                  </div>
                )}
              </div>
              <div className='p-7'>
                <h2 className='text-2xl'>{m.name}</h2>
                <p className='mt-3 text-ink/80'>{m.description}</p>
              </div>
            </article>
          ))}
        </div>
        <div className='container-page mt-16'>
          <div className='rounded-3xl bg-cream-100 p-10 text-center'>
            <h2 className='text-3xl'>Interested in serving?</h2>
            <p className='mx-auto mt-3 max-w-xl text-muted'>
              Talk with any of our ministers after service, or send us a note and we&apos;ll help you find the right fit.
            </p>
            <Link href='/visit#contact' className='btn btn-primary mt-6'>Get in Touch</Link>
          </div>
        </div>
      </section>
    </>
  );
}
