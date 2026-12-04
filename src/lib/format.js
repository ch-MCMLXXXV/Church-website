// The church is in Camp Hill, AL, so all dates display in Central time no
// matter where the server or visitor is.
const TZ = 'America/Chicago';

const fmt = (opts) => new Intl.DateTimeFormat('en-US', { timeZone: TZ, ...opts });
const dayKey = (d) => fmt({ year: 'numeric', month: '2-digit', day: '2-digit' }).format(d);

/** An event stays "upcoming" until 6 hours after it starts (or after its end date). */
export function isPastEvent({ start, end }, now = Date.now()) {
  return new Date(end || start).getTime() < now - 6 * 3600 * 1000;
}

export function eventDateParts(iso) {
  const d = new Date(iso);
  return {
    month: fmt({ month: 'short' }).format(d),
    day: fmt({ day: 'numeric' }).format(d),
    weekday: fmt({ weekday: 'long' }).format(d),
  };
}

/** e.g. "Sunday, August 4, 2024 · 2:00 PM" or "Aug 5 – 7, 2024 · 6:30 PM" */
export function formatEventWhen(start, end) {
  const s = new Date(start);
  const time = fmt({ hour: 'numeric', minute: '2-digit' }).format(s);
  if (end && dayKey(new Date(end)) !== dayKey(s)) {
    const e = new Date(end);
    const monthYear = fmt({ month: 'short', year: 'numeric' });
    const monthDay = fmt({ month: 'short', day: 'numeric' });
    const year = fmt({ year: 'numeric' }).format(e);
    const endText = monthYear.format(s) === monthYear.format(e) ? fmt({ day: 'numeric' }).format(e) : monthDay.format(e);
    const range = `${monthDay.format(s)} – ${endText}, ${year}`;
    return `${range} · ${time}`;
  }
  return `${fmt({ weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' }).format(s)} · ${time}`;
}

/** Sermon dates are plain YYYY-MM-DD, so format without a time-zone shift. */
export function formatPlainDate(ymd) {
  if (!ymd) return '';
  const [y, m, d] = ymd.split('-').map(Number);
  return new Intl.DateTimeFormat('en-US', { dateStyle: 'long', timeZone: 'UTC' }).format(Date.UTC(y, m - 1, d));
}

export function mapsLinks(address) {
  const q = encodeURIComponent((address || '').replace(/\n/g, ', '));
  return {
    embed: `https://www.google.com/maps?q=${q}&output=embed`,
    directions: `https://www.google.com/maps/dir/?api=1&destination=${q}`,
  };
}

export const telHref = (phone) => `tel:${(phone || '').replace(/[^\d+]/g, '')}`;

/** Returns a YouTube video id for any common YouTube URL shape, else null. */
export function youtubeId(url) {
  if (!url) return null;
  try {
    const u = new URL(url);
    const host = u.hostname.replace(/^www\.|^m\./, '');
    if (host === 'youtu.be') return u.pathname.slice(1).split('/')[0] || null;
    if (host === 'youtube.com' || host === 'youtube-nocookie.com') {
      if (u.searchParams.get('v')) return u.searchParams.get('v');
      const m = u.pathname.match(/^\/(embed|shorts|live|v)\/([\w-]{6,})/);
      return m ? m[2] : null;
    }
  } catch {}
  return null;
}

export function isInternalHref(href) {
  return typeof href === 'string' && href.startsWith('/') && !href.startsWith('//');
}
