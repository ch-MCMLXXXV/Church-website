'use client';

import { useState } from 'react';
import { CheckCircle2, Loader2 } from 'lucide-react';

const reasons = ['Planning a visit', 'Prayer request', 'Question for the church', 'Something else'];

const field =
  'mt-1.5 block w-full rounded-lg border border-cream-200 bg-white px-4 py-3 text-ink shadow-xs placeholder:text-ink/40 focus:border-gold-500 focus:ring-2 focus:ring-gold-200 focus:outline-none';
const label = 'text-sm font-semibold text-navy-900';

export default function ContactForm({ fallbackContact }) {
  const [status, setStatus] = useState('idle'); // idle | sending | sent | error

  async function onSubmit(e) {
    e.preventDefault();
    setStatus('sending');
    const data = new URLSearchParams(new FormData(e.currentTarget));
    try {
      const res = await fetch('/__forms.html', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: data.toString(),
      });
      if (!res.ok) throw new Error(`Status ${res.status}`);
      setStatus('sent');
    } catch {
      setStatus('error');
    }
  }

  if (status === 'sent') {
    return (
      <div className='card flex flex-col items-center p-10 text-center' role='status'>
        <CheckCircle2 className='size-12 text-gold-500' aria-hidden />
        <h3 className='mt-4 text-2xl'>Thank you!</h3>
        <p className='mt-2 max-w-sm text-muted'>
          We&apos;ve received your message and someone from Mt. Lovely will be in touch soon. God bless you.
        </p>
      </div>
    );
  }

  return (
    <form name='contact' onSubmit={onSubmit} className='card space-y-5 p-6 sm:p-8'>
      <input type='hidden' name='form-name' value='contact' />
      <p hidden>
        <label>
          Leave this empty: <input name='bot-field' tabIndex={-1} autoComplete='off' />
        </label>
      </p>
      <div className='grid gap-5 sm:grid-cols-2'>
        <div>
          <label htmlFor='cf-name' className={label}>Your name</label>
          <input id='cf-name' name='name' required autoComplete='name' className={field} />
        </div>
        <div>
          <label htmlFor='cf-phone' className={label}>
            Phone <span className='font-normal text-muted'>(optional)</span>
          </label>
          <input id='cf-phone' name='phone' type='tel' autoComplete='tel' className={field} />
        </div>
      </div>
      <div>
        <label htmlFor='cf-email' className={label}>Email</label>
        <input id='cf-email' name='email' type='email' required autoComplete='email' className={field} />
      </div>
      <div>
        <label htmlFor='cf-reason' className={label}>How can we help?</label>
        <select id='cf-reason' name='reason' className={field} defaultValue={reasons[0]}>
          {reasons.map((r) => (
            <option key={r}>{r}</option>
          ))}
        </select>
      </div>
      <div>
        <label htmlFor='cf-message' className={label}>Message</label>
        <textarea id='cf-message' name='message' rows={5} required className={field} />
      </div>
      {status === 'error' && (
        <p className='rounded-lg bg-burgundy-50 px-4 py-3 text-sm text-burgundy-800' role='alert'>
          Sorry, your message didn&apos;t go through. Please try again{fallbackContact ? `, or reach us at ${fallbackContact}` : ''}.
        </p>
      )}
      <button type='submit' disabled={status === 'sending'} className='btn btn-primary w-full sm:w-auto disabled:opacity-70'>
        {status === 'sending' && <Loader2 className='size-4 animate-spin' aria-hidden />}
        {status === 'sending' ? 'Sending…' : 'Send Message'}
      </button>
    </form>
  );
}
