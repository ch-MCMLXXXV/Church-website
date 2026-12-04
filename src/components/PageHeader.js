import Image from 'next/image';

/** Title band at the top of inner pages. */
export default function PageHeader({ eyebrow, title, intro, image = '/church2.jpg' }) {
  return (
    <section className='relative isolate overflow-hidden bg-navy-950'>
      <Image src={image} alt='' fill sizes='100vw' className='-z-10 object-cover opacity-25' />
      <div className='absolute inset-0 -z-10 bg-linear-to-b from-navy-950/40 via-navy-950/70 to-navy-950' />
      <div className='container-page py-20 text-center sm:py-24'>
        {eyebrow && <p className='eyebrow text-gold-300'>{eyebrow}</p>}
        <h1 className='mt-3 text-4xl text-white sm:text-5xl lg:text-6xl'>{title}</h1>
        {intro && <p className='mx-auto mt-5 max-w-2xl text-lg text-navy-100'>{intro}</p>}
      </div>
    </section>
  );
}
