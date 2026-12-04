import { Playfair_Display, Source_Sans_3 } from 'next/font/google';
import './globals.css';
import { churchName } from '@/content/static';

const playfair = Playfair_Display({ subsets: ['latin'], style: ['normal', 'italic'], variable: '--font-playfair', display: 'swap' });
const sourceSans = Source_Sans_3({ subsets: ['latin'], variable: '--font-source-sans', display: 'swap' });

// Netlify sets URL to the site's primary address at build time.
const siteUrl = process.env.URL || 'http://localhost:3000';

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: churchName, template: `%s | Mt. Lovely Baptist Church` },
  description:
    'Mt. Lovely Missionary Baptist Church in Camp Hill, Alabama — a people who love the Lord. Join us Sundays at 10:00 AM for worship.',
  icons: { icon: '/brand/emblem-mark.png', apple: '/brand/emblem-mark.png' },
  openGraph: {
    type: 'website',
    siteName: churchName,
    images: [{ url: '/church.jpg', width: 1500, height: 1000 }],
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang='en' className={`${playfair.variable} ${sourceSans.variable}`}>
      <body>{children}</body>
    </html>
  );
}
