import Image from 'next/image';
import PageHeader from '@/components/PageHeader';
import RichText from '@/components/RichText';
import SanityImage from '@/components/SanityImage';
import SectionHeading from '@/components/SectionHeading';
import { getAbout } from '@/sanity/data';
import { leadership } from '@/content/static';

export const metadata = {
  title: 'About Us',
  description: 'The history, pastor, leadership and mission of Mt. Lovely Missionary Baptist Church in Camp Hill, Alabama.',
};

export default async function AboutPage() {
  const about = await getAbout();
  return (
    <>
      <PageHeader eyebrow='About Us' title='Our Story, Our Pastor, Our Mission' image='/pulpit.jpg' />

      <nav aria-label='On this page' className='border-b border-cream-200 bg-white'>
        <ul className='container-page flex gap-6 overflow-x-auto py-4 text-sm font-semibold whitespace-nowrap text-navy-900'>
          {[['#history', 'Our History'], ['#pastor', "Pastor's Letter"], ['#leadership', 'Leadership'], ['#mission', 'Our Mission']].map(([href, label]) => (
            <li key={href}><a href={href} className='hover:text-burgundy-700'>{label}</a></li>
          ))}
        </ul>
      </nav>

      <section id='history' className='py-24'>
        <div className='container-page grid gap-14 lg:grid-cols-[1fr_1.2fr]'>
          <div className='relative aspect-4/3 overflow-hidden rounded-3xl lg:sticky lg:top-28 lg:aspect-4/5 lg:self-start'>
            <SanityImage image={about.historyImage} fallback='/pulpit.jpg' alt='The pulpit at Mt. Lovely' sizes='(min-width: 1024px) 45vw, 100vw' width={1200} />
          </div>
          <div>
            <p className='eyebrow'>Our History</p>
            <h2 className='mt-3 text-4xl sm:text-5xl'>{about.historyHeading}</h2>
            <RichText value={about.history} className='mt-8' />
          </div>
        </div>
      </section>

      <section id='pastor' className='bg-cream-100 py-24'>
        <div className='container-page'>
          <div className='card mx-auto grid max-w-5xl overflow-hidden md:grid-cols-[0.8fr_1.4fr]'>
            <div className='bg-navy-900'>
              <div className='relative aspect-4/3 sm:aspect-4/5'>
                <SanityImage image={about.pastorPhoto} fallback='/harris2.jpg' alt={about.pastorName} sizes='(min-width: 768px) 35vw, 100vw' width={900} className='object-[50%_30%]' />
                <div className='absolute inset-x-0 bottom-0 bg-linear-to-t from-navy-950/90 to-transparent p-6 pt-20'>
                  <p className='font-display text-2xl text-white'>{about.pastorName}</p>
                  <p className='text-sm font-semibold tracking-wide text-gold-300 uppercase'>{about.pastorTitle}</p>
                </div>
              </div>            </div>
            <div className='p-8 sm:p-12'>
              <p className='eyebrow'>From the Pastor&apos;s Desk</p>
              <RichText value={about.pastorLetter} className='mt-6' />
              <div className='mt-8 border-t border-cream-200 pt-6'>
                <p className='text-ink/80'>{about.pastorSignoff}</p>
                <p className='mt-1 font-display text-2xl text-navy-900 italic'>{about.pastorName}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id='leadership' className='py-24'>
        <div className='container-page'>
          <SectionHeading eyebrow='Leadership' title='Our Ministers' />
          <ul className='mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4'>
            {leadership.map((p) => (
              <li key={p.name} className='card flex flex-col items-center p-8 text-center'>
                <div className='relative grid size-28 place-items-center overflow-hidden rounded-full bg-gold-100'>
                  {p.photo ? (
                    <Image src={p.photo} alt={p.name} fill sizes='112px' className='object-cover object-[50%_25%]' />
                  ) : (
                    <span className='font-display text-3xl text-gold-600' aria-hidden>
                      {initials(p.name)}
                    </span>
                  )}
                </div>
                <p className='mt-5 font-display text-xl leading-snug text-navy-900'>{p.name}</p>
                <p className='mt-1 text-sm font-semibold tracking-wide text-burgundy-700 uppercase'>{p.role}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id='mission' className='bg-navy-950 py-24 text-navy-100'>
        <div className='container-page'>
          <div className='mx-auto max-w-3xl text-center'>
            <p className='eyebrow text-gold-300'>Our Mission</p>
            <h2 className='mt-3 text-4xl text-white sm:text-5xl'>Called to Preach, Teach &amp; Serve</h2>
            <RichText value={about.missionIntro} className='mt-6 prose-invert prose-p:text-navy-100' />
          </div>
          <ol className='mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3'>
            {about.missionPoints.map((m, i) => (
              <li key={m._key || m.title} className='rounded-2xl border border-white/10 bg-white/[0.03] p-8'>
                <span className='font-display text-4xl text-gold-400'>{String(i + 1).padStart(2, '0')}</span>
                <h3 className='mt-3 text-xl text-white'>{m.title}</h3>
                {m.description && <p className='mt-2 text-navy-100/85'>{m.description}</p>}
              </li>
            ))}
          </ol>
        </div>
      </section>
    </>
  );
}

function initials(name) {
  return name
    .replace(/^(Rev\.|Dr\.|Min\.|Minister|Reverend)\s+/gi, '')
    .replace(/^(Dr\.)\s+/i, '')
    .split(/\s+/)
    .filter((w) => /^[A-Z]/.test(w))
    .slice(0, 2)
    .map((w) => w[0])
    .join('');
}
