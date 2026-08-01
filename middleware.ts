import { auth } from '@/lib/auth'
import { pool } from '@/lib/db'
import type { NextRequest } from 'next/server'
import { NextResponse } from 'next/server'

// This will run on every request
export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl

  // Only check admin/super-admin routes and init route
  if (
    !pathname.startsWith('/admin') &&
    !pathname.startsWith('/super-admin') &&
    !pathname.startsWith('/init-super-admin')
  ) {
    return NextResponse.next()
  }

  // Check if super admin exists first (for init route)
  if (pathname.startsWith('/init-super-admin')) {
    try {
      const db = pool
      const client = await db.getConnection()
      try {
        const result = await client.query(
          `SELECT "userId" FROM "userRole" WHERE role = 'super_admin' LIMIT 1`
        )
        if (result.rows.length > 0) {
          // Super admin exists, redirect to dashboard
          return NextResponse.redirect(new URL('/dashboard', request.url))
        }
      } finally {
        client.release()
      }
    } catch (error) {
      console.error('Middleware error checking super admin:', error)
    }
    return NextResponse.next()
  }

  // For admin/super-admin routes, check authentication
  const headersList = request.headers
  let user
  
  try {
    const sessionData = await auth.api.getSession({
      headers: headersList,
    })
    user = sessionData?.user
  } catch (error) {
    console.error('Error getting session in middleware:', error)
  }

  // Redirect to sign-in if not authenticated
  if (!user) {
    return NextResponse.redirect(new URL('/sign-in', request.url))
  }

  // Check user role for admin/super-admin routes
  if (pathname.startsWith('/super-admin') || pathname.startsWith('/admin')) {
    try {
      const db = pool
      const client = await db.getConnection()
      try {
        const result = await client.query(
          `SELECT role FROM "userRole" WHERE "userId" = $1`,
          [user.id]
        )
        const userRole = result.rows[0]?.role || 'user'

        // Check if user is super admin
        if (pathname.startsWith('/super-admin')) {
          if (userRole !== 'super_admin') {
            return NextResponse.redirect(new URL('/dashboard', request.url))
          }
        }
        // Check if user is admin or super admin
        else if (pathname.startsWith('/admin')) {
          if (userRole !== 'admin' && userRole !== 'super_admin') {
            return NextResponse.redirect(new URL('/dashboard', request.url))
          }
        }
      } finally {
        client.release()
      }
    } catch (error) {
      console.error('Error checking user role in middleware:', error)
      // On error, allow access (fail open rather than blocking)
    }
  }

  return NextResponse.next()
}

export const config = {
  matcher: [
    '/admin/:path*',
    '/super-admin/:path*',
    '/init-super-admin/:path*',
  ],
}
