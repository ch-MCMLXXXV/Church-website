import { CalendarDays } from 'lucide-react';

export default function ServiceTimes({ services, variant = 'cards' }) {
  if (variant === 'list') {
    return (
      <ul className='divide-y divide-cream-200'>
        {services.map((s) => (
          <li key={s._key || s.name} className='flex items-baseline justify-between gap-4 py-4'>
            <div>
              <p className='font-semibold text-navy-900'>{s.name}</p>
              {s.note && <p className='text-sm text-muted'>{s.note}</p>}
            </div>
            <p className='shrink-0 text-right font-display text-lg text-burgundy-700'>
              {s.day} <span className='text-ink/50'>·</span> {s.time}
            </p>
          </li>
        ))}
      </ul>
    );
  }
  return (
    <ul className='grid gap-4 sm:grid-cols-2 lg:grid-cols-3'>
      {services.map((s) => (
        <li key={s._key || s.name} className='card flex gap-4 p-6'>
          <div className='grid size-12 shrink-0 place-items-center rounded-full bg-gold-100 text-gold-600'>
            <CalendarDays className='size-6' aria-hidden />
          </div>
          <div>
            <p className='text-sm font-semibold tracking-wide text-burgundy-700 uppercase'>{s.day}</p>
            <p className='font-display text-2xl text-navy-900'>{s.time}</p>
            <p className='font-semibold text-ink/80'>{s.name}</p>
            {s.note && <p className='mt-1 text-sm text-muted'>{s.note}</p>}
          </div>
        </li>
      ))}
    </ul>
  );
}
