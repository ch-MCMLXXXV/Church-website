import { Megaphone } from 'lucide-react';
import SmartLink from './SmartLink';

export default function AnnouncementBar({ announcement }) {
  if (!announcement?.enabled || !announcement.text) return null;
  const { text, linkText, linkUrl } = announcement;
  return (
    <div className='bg-burgundy-700 text-white'>
      <div className='container-page flex flex-wrap items-center justify-center gap-x-3 gap-y-1 py-2.5 text-center text-[0.95rem]'>
        <Megaphone className='size-4 shrink-0 text-gold-300' aria-hidden />
        <p className='font-medium'>{text}</p>
        {linkUrl && (
          <SmartLink href={linkUrl} className='font-semibold text-gold-200 underline underline-offset-2 hover:text-white'>
            {linkText || 'Learn more'}
          </SmartLink>
        )}
      </div>
    </div>
  );
}
