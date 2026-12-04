// Brand icons (not included in lucide), drawn as simple single-path SVGs.
const icons = {
  Facebook: 'M14 8.5V6.6c0-.8.2-1.3 1.4-1.3H17V2.2c-.3 0-1.3-.2-2.5-.2-2.5 0-4.2 1.5-4.2 4.3v2.2H7.5v3.3h2.8V22H14v-10.2h2.8l.4-3.3H14Z',
  YouTube:
    'M21.6 7.2a2.5 2.5 0 0 0-1.8-1.8C18.2 5 12 5 12 5s-6.2 0-7.8.4A2.5 2.5 0 0 0 2.4 7.2C2 8.8 2 12 2 12s0 3.2.4 4.8a2.5 2.5 0 0 0 1.8 1.8C5.8 19 12 19 12 19s6.2 0 7.8-.4a2.5 2.5 0 0 0 1.8-1.8c.4-1.6.4-4.8.4-4.8s0-3.2-.4-4.8ZM10 15V9l5.2 3-5.2 3Z',
};

export default function SocialIcons({ settings, className = '' }) {
  const links = [
    ['Facebook', settings.facebookUrl],
    ['YouTube', settings.youtubeUrl],
  ].filter(([, url]) => url);
  if (!links.length) return null;
  return (
    <div className={`flex gap-3 ${className}`}>
      {links.map(([name, url]) => (
        <a
          key={name}
          href={url}
          target='_blank'
          rel='noopener noreferrer'
          className='grid size-10 place-items-center rounded-full bg-white/10 text-white transition-colors hover:bg-gold-400 hover:text-navy-950'
        >
          <span className='sr-only'>{name}</span>
          <svg viewBox='0 0 24 24' className='size-5' fill='currentColor' aria-hidden>
            <path d={icons[name]} />
          </svg>
        </a>
      ))}
    </div>
  );
}
