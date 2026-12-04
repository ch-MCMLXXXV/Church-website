'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Play } from 'lucide-react';

/**
 * Shows the video's thumbnail with a play button and only loads YouTube's
 * player (about 1 MB of scripts) when someone actually presses play.
 */
export default function YouTubePlayer({ id, title }) {
  const [playing, setPlaying] = useState(false);
  return (
    <div className='relative aspect-video overflow-hidden rounded-2xl bg-navy-950'>
      {playing ? (
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${id}?rel=0&autoplay=1`}
          title={title}
          allow='accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share'
          allowFullScreen
          className='absolute inset-0 size-full'
        />
      ) : (
        <button type='button' onClick={() => setPlaying(true)} className='group absolute inset-0 size-full cursor-pointer'>
          <Image
            src={`https://i.ytimg.com/vi/${id}/hqdefault.jpg`}
            alt=''
            fill
            sizes='(min-width: 1024px) 60vw, 100vw'
            className='object-cover opacity-90 transition-opacity group-hover:opacity-100'
          />
          <span className='absolute inset-0 bg-navy-950/20' />
          <span className='absolute top-1/2 left-1/2 grid size-20 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-burgundy-700 text-white shadow-xl transition-transform group-hover:scale-110'>
            <Play className='ml-1 size-9 fill-current' aria-hidden />
          </span>
          <span className='sr-only'>Play video: {title}</span>
        </button>
      )}
    </div>
  );
}
