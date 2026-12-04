import PageHeader from '@/components/PageHeader';
import EventCard from '@/components/EventCard';
import { getEvents, getSettings } from '@/sanity/data';

export const metadata = {
  title: 'Events',
  description: 'Anniversaries, revivals and special services at Mt. Lovely Missionary Baptist Church.',
};

export default async function EventsPage() {
  const [{ upcoming, past }, settings] = await Promise.all([getEvents(), getSettings()]);
  return (
    <>
      <PageHeader eyebrow="What's Happening" title='Events & Announcements' intro='Special services, anniversaries and gatherings. Everyone is welcome.' image='/sundayschool.jpg' />

      <section className='py-24'>
        <div className='container-page'>
          <h2 className='text-3xl'>Upcoming</h2>
          {upcoming.length ? (
            <div className='mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3'>
              {upcoming.map((e) => (
                <EventCard key={e._id} event={e} />
              ))}
            </div>
          ) : (
            <div className='card mt-8 p-10 text-center'>
              <p className='text-lg text-ink/80'>There are no upcoming events posted right now. Check back soon!</p>
              {settings.facebookUrl && (
                <a href={settings.facebookUrl} target='_blank' rel='noopener noreferrer' className='btn btn-outline mt-6'>
                  Follow us on Facebook
                </a>
              )}
            </div>
          )}

          {past.length > 0 && (
            <>
              <h2 className='mt-20 text-3xl'>Recent Events</h2>
              <div className='mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3'>
                {past.slice(0, 6).map((e) => (
                  <EventCard key={e._id} event={e} past />
                ))}
              </div>
            </>
          )}
        </div>
      </section>
    </>
  );
}
