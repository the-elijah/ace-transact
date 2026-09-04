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

/**
 * TEMPORARY TESTING BYPASS — do not enable in production.
 *
 * Set `AUTH_BYPASS=true` (server-side env var) to skip real authentication
 * for UI testing. While active, every guard short-circuits to a mock
 * super-admin session, so /dashboard, /p2p, /admin and /super-admin all
 * render without a logged-in user and without touching the database.
 *
 * The flag is intentionally checked as the VERY FIRST thing in each guard —
 * no session lookup, no DB query, no redirect happens while it is on.
 * Remove this block (or simply leave the env var unset) to restore real
 * auth/role enforcement exactly as before.
 */
const BYPASS_ENABLED = process.env.AUTH_BYPASS === 'true'

/** Mock user returned while the testing bypass is active. */
const BYPASS_USER = {
  id: 'auth-bypass-user',
  name: 'Test User',
  email: 'test@acelocal.dev',
  emailVerified: true,
  image: null,
  createdAt: new Date(),
}

/** Mock super-admin role while the testing bypass is active. */
const BYPASS_ROLE: Role = 'super_admin'

function bypassSession() {
  return { user: BYPASS_USER, session: { id: 'auth-bypass-session' }, role: BYPASS_ROLE }
}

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
  // TEMPORARY testing bypass — see the note at the top of this file.
  if (BYPASS_ENABLED) {
    return bypassSession()
  }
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
  // TEMPORARY testing bypass — see the note at the top of this file.
  // Returns a mock super-admin, which satisfies every role check.
  if (BYPASS_ENABLED) {
    return bypassSession()
  }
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
