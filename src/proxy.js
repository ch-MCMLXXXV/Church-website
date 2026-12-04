import { NextResponse } from 'next/server';

// Old capitalized URLs → new lowercase ones. Exact, case-sensitive match
// (next.config redirects are case-insensitive and would loop for these).
const legacy = { '/About': '/about', '/Events': '/events' };

export function proxy(request) {
  const to = legacy[request.nextUrl.pathname];
  if (!to) return NextResponse.next();
  const url = request.nextUrl.clone();
  url.pathname = to;
  return NextResponse.redirect(url, 308);
}

export const config = { matcher: ['/About', '/Events'] };
