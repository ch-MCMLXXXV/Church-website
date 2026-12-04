import { Clock, Mail, MapPin, Navigation, Phone } from 'lucide-react';
import PageHeader from '@/components/PageHeader';
import ServiceTimes from '@/components/ServiceTimes';
import ContactForm from '@/components/ContactForm';
import { getSettings } from '@/sanity/data';
import { visitFaq } from '@/content/static';
import { mapsLinks, telHref } from '@/lib/format';

export const metadata = {
  title: 'Plan Your Visit',
  description: 'Service times, directions and what to expect at Mt. Lovely Missionary Baptist Church in Camp Hill, Alabama.',
};

export default async function VisitPage() {
  const settings = await getSettings();
  const { address, phone, email, officeHours, serviceTimes } = settings;
  const maps = mapsLinks(address);

  return (
    <>
      <PageHeader eyebrow='Plan Your Visit' title='We Can’t Wait to Meet You' intro='Here’s everything you need to know before your first Sunday at Mt. Lovely.' image='/church.jpg' />

      <section className='py-24'>
        <div className='container-page grid gap-12 lg:grid-cols-2'>
          <div>
            <p className='eyebrow'>When</p>
            <h2 className='mt-3 text-4xl'>Service Times</h2>
            <div className='card mt-8 px-6'>
              <ServiceTimes services={serviceTimes} variant='list' />
            </div>

            <p className='eyebrow mt-16'>What to Expect</p>
            <h2 className='mt-3 text-4xl'>Your First Visit</h2>
            <div className='mt-8 space-y-3'>
              {visitFaq.map((f) => (
                <details key={f.q} className='group card px-6 py-5 open:pb-6'>
                  <summary className='flex cursor-pointer list-none items-center justify-between gap-4 font-display text-xl text-navy-900 [&::-webkit-details-marker]:hidden'>
                    {f.q}
                    <span className='text-2xl text-gold-500 transition-transform group-open:rotate-45' aria-hidden>+</span>
                  </summary>
                  <p className='mt-3 text-ink/80'>{f.a}</p>
                </details>
              ))}
            </div>
          </div>

          <div>
            <p className='eyebrow'>Where</p>
            <h2 className='mt-3 text-4xl'>Location</h2>
            <div className='card mt-8 overflow-hidden'>
              {address && (
                <iframe
                  title='Map to Mt. Lovely Missionary Baptist Church'
                  src={maps.embed}
                  loading='lazy'
                  referrerPolicy='no-referrer-when-downgrade'
                  className='aspect-4/3 w-full border-0 grayscale-[30%]'
                />
              )}
              <div className='space-y-4 p-6'>
                {address && (
                  <p className='flex gap-3'>
                    <MapPin className='mt-1 size-5 shrink-0 text-gold-500' aria-hidden />
                    <span className='whitespace-pre-line'>{address}</span>
                  </p>
                )}
                {phone && (
                  <p className='flex gap-3'>
                    <Phone className='mt-1 size-5 shrink-0 text-gold-500' aria-hidden />
                    <a href={telHref(phone)} className='hover:text-burgundy-700'>{phone}</a>
                  </p>
                )}
                {email && (
                  <p className='flex gap-3'>
                    <Mail className='mt-1 size-5 shrink-0 text-gold-500' aria-hidden />
                    <a href={`mailto:${email}`} className='break-all hover:text-burgundy-700'>{email}</a>
                  </p>
                )}
                {officeHours && (
                  <p className='flex gap-3'>
                    <Clock className='mt-1 size-5 shrink-0 text-gold-500' aria-hidden />
                    <span>Church office: {officeHours}</span>
                  </p>
                )}
                {address && (
                  <a href={maps.directions} target='_blank' rel='noopener noreferrer' className='btn btn-primary w-full sm:w-auto'>
                    <Navigation className='size-4' aria-hidden /> Get Directions
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id='contact' className='bg-cream-100 py-24'>
        <div className='container-page grid gap-12 lg:grid-cols-[1fr_1.3fr]'>
          <div>
            <p className='eyebrow'>Contact Us</p>
            <h2 className='mt-3 text-4xl'>Have a question or a prayer request?</h2>
            <p className='mt-5 text-lg text-ink/80'>
              Send us a message and someone from our church family will get back to you. Prayer requests are kept with care.
            </p>
          </div>
          <ContactForm fallbackContact={phone || email} />
        </div>
      </section>
    </>
  );
}
