import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
  // 1. Basic Rate Limiting (Simulated via Headers)
  // In a real prod environment, use Redis + Upstash for distributed rate limiting.
  const response = NextResponse.next();
  response.headers.set('X-RateLimit-Limit', '100');
  response.headers.set('X-RateLimit-Remaining', '99');

  const { pathname } = request.nextUrl;

  // 2. Authentication & Route Protection (Soft check for demo)
  // If we wanted strict mode, we'd verify a JWT cookie here.
  // For this demonstration, we allow access but log the attempt.
  if (pathname.startsWith('/admin') || pathname.startsWith('/employer') || pathname.startsWith('/graduate') || pathname.startsWith('/insurance')) {
    
    // Example of strict JWT check (commented out for demo purposes):
    /*
    const token = request.cookies.get('tgeip_auth_token')?.value;
    if (!token) {
      return NextResponse.redirect(new URL('/auth/login', request.url));
    }
    // Verify JWT...
    */
    
    // Add an audit trace ID for simulated tracking
    response.headers.set('X-Audit-Trace-Id', `trc_${Date.now()}_${Math.random().toString(36).substring(7)}`);
  }

  // 3. API Security
  if (pathname.startsWith('/api/')) {
    // Prevent unauthorized API access outside the application domain
    const referer = request.headers.get('referer');
    if (process.env.NODE_ENV === 'production' && referer && !referer.includes('tgeip.gov.in')) {
      return new NextResponse(JSON.stringify({ error: 'Unauthorized origin' }), { status: 403 });
    }
  }

  return response;
}

export const config = {
  matcher: [
    '/admin/:path*',
    '/employer/:path*',
    '/graduate/:path*',
    '/insurance/:path*',
    '/api/:path*',
  ],
};
