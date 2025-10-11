import { NextResponse } from 'next/server';

export function middleware(request) {
  const { pathname } = request.nextUrl;

  // Skip API, _next/static, and favicon
  if (
    pathname.startsWith('/api') ||
    pathname.startsWith('/_next') ||
    pathname === '/favicon.ico'
  ) {
    return NextResponse.next();
  }

  // Redirect root "/" to "/en"
  if (pathname === '/') {
    const url = request.nextUrl.clone();
    url.pathname = '/en';
    return NextResponse.redirect(url, 308); // permanent redirect
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/', '/((?!api|_next/static|favicon.ico).*)'],
};
