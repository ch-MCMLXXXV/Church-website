import Link from 'next/link';
import SiteLayout from './(site)/layout';

export const metadata = { title: 'Page Not Found' };

export default function NotFound() {
  return (
    <SiteLayout>
    <section className='py-32'>
      <div className='container-page max-w-xl text-center'>
        <p className='eyebrow'>Page not found</p>
        <h1 className='mt-3 text-5xl'>We couldn’t find that page.</h1>
        <p className='mt-5 text-lg text-muted'>It may have moved when we updated our website.</p>
        <div className='mt-8 flex flex-wrap justify-center gap-4'>
          <Link href='/' className='btn btn-primary'>Go to the home page</Link>
          <Link href='/events' className='btn btn-outline'>See events</Link>
        </div>
      </div>
    </section>
    </SiteLayout>
  );
}
