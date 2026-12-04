import Image from 'next/image';
import { PlayCircle } from 'lucide-react';
import { youtubeId } from '@/lib/format';

/** YouTube links play inline; anything else (e.g. Facebook) opens in a new tab. */
export default function VideoEmbed({ url, title }) {
  const id = youtubeId(url);
  if (id) {
    return (
      <div className='relative aspect-video overflow-hidden rounded-2xl bg-navy-950'>
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${id}?rel=0`}
          title={title}
          loading='lazy'
          allow='accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share'
          allowFullScreen
          className='absolute inset-0 size-full'
        />
      </div>
    );
  }
  return <VideoLinkTile url={url} title={title} />;
}

export function VideoThumb({ url, title }) {
  const id = youtubeId(url);
  return (
    <div className='relative aspect-video overflow-hidden rounded-xl bg-navy-900'>
      {id ? (
        <Image src={`https://i.ytimg.com/vi/${id}/hqdefault.jpg`} alt='' fill sizes='(min-width: 1024px) 33vw, 100vw' className='object-cover transition-transform duration-500 group-hover:scale-105' />
      ) : (
        <Image src='/pulpit2.jpg' alt='' fill sizes='(min-width: 1024px) 33vw, 100vw' className='object-cover opacity-50' />
      )}
      <div className='absolute inset-0 grid place-items-center bg-navy-950/25'>
        <PlayCircle className='size-14 text-white drop-shadow' strokeWidth={1.5} aria-hidden />
      </div>
      <span className='sr-only'>Play {title}</span>
    </div>
  );
}

function VideoLinkTile({ url, title }) {
  return (
    <a href={url} target='_blank' rel='noopener noreferrer' className='group block'>
      <VideoThumb url={url} title={title} />
      <p className='mt-3 text-center text-sm font-semibold text-burgundy-700'>Watch on Facebook / external site ↗</p>
    </a>
  );
}
