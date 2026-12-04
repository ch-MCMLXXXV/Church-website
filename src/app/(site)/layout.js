import AnnouncementBar from '@/components/AnnouncementBar';
import SiteHeader from '@/components/SiteHeader';
import SiteFooter from '@/components/SiteFooter';
import { getSettings } from '@/sanity/data';
import { churchName } from '@/content/static';
import { mapsLinks } from '@/lib/format';

// Re-render pages at most every 5 minutes so "upcoming" events roll over to
// "past" on their own, even when nobody publishes anything.
export const revalidate = 300;

export default async function SiteLayout({ children }) {
  const settings = await getSettings();
  return (
    <div className='flex min-h-dvh flex-col'>
      <a href='#main' className='sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-full focus:bg-navy-900 focus:px-5 focus:py-3 focus:text-white'>
        Skip to content
      </a>
      <AnnouncementBar announcement={settings.announcement} />
      <SiteHeader settings={settings} />
      <main id='main' className='flex-1'>
        {children}
      </main>
      <SiteFooter settings={settings} />
      <ChurchJsonLd settings={settings} />
    </div>
  );
}

/** Structured data so Google can show service times and the address. */
function ChurchJsonLd({ settings }) {
  const [street, cityLine = ''] = (settings.address || '').split('\n');
  const m = cityLine.match(/^(.*),\s*([A-Z]{2})\s+(\d{5})/);
  const data = {
    '@context': 'https://schema.org',
    '@type': 'Church',
    name: churchName,
    url: process.env.URL,
    telephone: settings.phone || undefined,
    hasMap: mapsLinks(settings.address).directions,
    address: {
      '@type': 'PostalAddress',
      streetAddress: street,
      addressLocality: m?.[1] || cityLine,
      addressRegion: m?.[2],
      postalCode: m?.[3],
      addressCountry: 'US',
    },
    sameAs: [settings.facebookUrl, settings.youtubeUrl].filter(Boolean),
  };
  return (
    <script type='application/ld+json' dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }} />
  );
}
