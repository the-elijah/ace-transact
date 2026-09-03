import { headers } from 'next/headers'
import { redirect } from 'next/navigation'
import { auth } from '@/lib/auth'
import { getClient } from '@/lib/db'

/**
 * Server-side auth + role guards.
 *
 * Better-auth must run in the Node.js runtime (it uses Node-only APIs), so
 * role protection is enforced here — inside route handlers / page loaders —
 * rather than in the edge `middleware`/`proxy` file, which cannot import
 * better-auth or touch the database.
 */

type Role = 'user' | 'admin' | 'super_admin'

/** Returns the current user's role from the DB (defaults to 'user'). */
async function getUserRole(userId: string): Promise<Role> {
  const client = await getClient()
  try {
    const result = await client.query(
      `SELECT role FROM "userRole" WHERE "userId" = $1`,
      [userId]
    )
    return (result.rows[0]?.role as Role) ?? 'user'
  } finally {
    client.release()
  }
}

/**
 * Requires an authenticated session.
 * - When `redirectTo` is set, unauthenticated users are redirected there
 *   (default '/sign-in').
 * - When `redirectTo` is null, returns null for unauthenticated users instead
 *   of redirecting (use on public pages that render differently when logged in).
 */
export async function requireUser(redirectTo: string | null = '/sign-in') {
  const session = await auth.api.getSession({ headers: await headers() })
  if (!session?.user) {
    if (redirectTo !== null) {
      redirect(redirectTo)
    }
    return null
  }
  return { user: session.user, role: 'user' as Role }
}

/**
 * Requires an authenticated session AND a minimum role.
 * - Unauthenticated users are redirected to `/sign-in`.
 * - Authenticated users without the required role are redirected to
 *   `/dashboard` (the default post-login page).
 */
export async function requireRole(minRole: Role) {
  const session = await auth.api.getSession({ headers: await headers() })
  if (!session?.user) {
    redirect('/sign-in')
  }

  const role = await getUserRole(session.user.id)
  const hierarchy: Record<Role, number> = { user: 0, admin: 1, super_admin: 2 }
  if (hierarchy[role] < hierarchy[minRole]) {
    redirect('/dashboard')
  }

  return { user: session.user, role }
}
