import { NextRequest, NextResponse } from 'next/server'

/**
 * Edge middleware (Next 16 convention: file may be `middleware.ts` or
 * `proxy.ts`). This must stay LEAN and edge-compatible: it must NOT import
 * better-auth, `@/lib/db`, `pg`, or any Node-only API — edge workers do not
 * support them (e.g. jose/DecompressionStream, pg pools).
 *
 * Role-based access control is therefore enforced in the Node.js runtime via
 * the page-level guards in `@/lib/auth-guards` (`requireUser`/`requireRole`),
 * which are called by the dashboard, admin, super-admin and P2P pages.
 *
 * Here we only handle lightweight, stateless redirects that don't need a DB:
 * the root route, and legacy /settings → /dashboard.
 */
export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl

  // Public routes that never need redirect handling
  if (
    pathname === '/sign-in' ||
    pathname === '/sign-up' ||
    pathname === '/verify-email' ||
    pathname.startsWith('/api/auth') ||
    pathname.startsWith('/api/admin') ||
    pathname.startsWith('/_next') ||
    pathname.includes('/favicon')
  ) {
    return NextResponse.next()
  }

  // Root → dashboard (auth pages also redirect to /dashboard when logged in)
  if (pathname === '/') {
    return NextResponse.redirect(new URL('/dashboard', request.url))
  }

  // Legacy links from the sidebar that no longer have a route
  if (pathname === '/settings' || pathname === '/portfolio') {
    return NextResponse.redirect(new URL('/dashboard', request.url))
  }

  return NextResponse.next()
}

export const config = {
  runtime: "nodejs",
  // Match all paths except Next.js internals and static files
  matcher: ['/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp|ico)$).*)'],
}
