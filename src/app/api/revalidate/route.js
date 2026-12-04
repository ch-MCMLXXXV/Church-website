import { revalidateTag } from 'next/cache';
import { NextResponse } from 'next/server';
import { parseBody } from 'next-sanity/webhook';
import { CACHE_TAG } from '@/sanity/data';

// Called by a Sanity webhook whenever content is published, so changes
// appear on the site within seconds instead of waiting for the 60s refresh.
export async function POST(req) {
  const secret = process.env.SANITY_REVALIDATE_SECRET;
  if (!secret) {
    return NextResponse.json({ message: 'SANITY_REVALIDATE_SECRET is not set' }, { status: 500 });
  }
  try {
    const { isValidSignature, body } = await parseBody(req, secret, true);
    if (!isValidSignature) {
      return NextResponse.json({ message: 'Invalid signature' }, { status: 401 });
    }
    revalidateTag(CACHE_TAG, { expire: 0 });
    return NextResponse.json({ revalidated: true, type: body?._type ?? null });
  } catch (err) {
    console.error('[revalidate]', err);
    return NextResponse.json({ message: 'Error revalidating' }, { status: 500 });
  }
}
