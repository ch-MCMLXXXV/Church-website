import { formatPlainDate, youtubeId } from '@/lib/format';
import { VideoThumb } from './VideoEmbed';

export default function SermonCard({ sermon }) {
  const { title, date, speaker, scripture, videoUrl } = sermon;
  const href = youtubeId(videoUrl) ? `https://www.youtube.com/watch?v=${youtubeId(videoUrl)}` : videoUrl;
  return (
    <article className='group'>
      <a href={href} target='_blank' rel='noopener noreferrer' className='block'>
        <VideoThumb url={videoUrl} title={title} />
        <p className='mt-4 text-sm font-semibold tracking-wide text-burgundy-700 uppercase'>{formatPlainDate(date)}</p>
        <h3 className='mt-1 text-xl leading-snug group-hover:text-burgundy-700'>{title}</h3>
        <p className='mt-1 text-sm text-muted'>{[speaker, scripture].filter(Boolean).join(' · ')}</p>
      </a>
    </article>
  );
}
