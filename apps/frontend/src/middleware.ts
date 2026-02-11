import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
  const userAgent = request.headers.get('user-agent') || '';
  
  // Simple check for mobile devices
  const isMobile = /android|iphone|ipad|ipod|blackberry|iemobile|opera mini/i.test(userAgent);
  
  const pathname = request.nextUrl.pathname;

  // Root path handling
  if (pathname === '/') {
    // Redirect logic:
    // Mobile -> /flow/chat
    // Desktop -> /flow/immersive
    if (isMobile) {
      return NextResponse.redirect(new URL('/flow/chat', request.url));
    } else {
      return NextResponse.redirect(new URL('/flow/immersive', request.url));
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: '/',
};
