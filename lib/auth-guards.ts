import { headers } from 'next/headers'
import { redirect } from 'next/navigation'
import { auth } from '@/lib/auth'
import { getClient } from '@/lib/db'
import { AUTH_BYPASS_ENABLED, bypassSession } from '@/lib/auth-bypass'

/**
 * Server-side auth + role guards.
 *
 * Better-auth must run in the Node.js runtime (it uses Node-only APIs), so
 * role protection is enforced here — inside route handlers / page loaders —
 * rather than in the edge `middleware`/`proxy` file, which cannot import
 * better-auth or touch the database.
 */

export type Role = 'user' | 'admin' | 'super_admin'

/**
 * TEMPORARY TESTING BYPASS — do not enable in production.
 *
 * Set `AUTH_BYPASS=true` (server-side env var) to disable the auth UI and
 * skip real authentication for testing:
 *   - The sign-in / sign-up / verify-email pages redirect to /dashboard.
 *   - Every guard below short-circuits to a mock super-admin session, so
 *     /dashboard, /p2p, /admin and /super-admin all render without a
 *     logged-in user and without touching the database.
 *
 * The flag is intentionally checked as the VERY FIRST thing in each guard —
 * no session lookup, no DB query, no redirect-to-auth happens while it is on.
 * Remove this block (or simply leave the env var unset) to restore real
 * auth/role enforcement exactly as before. Shared state lives in
 * lib/auth-bypass.ts.
 */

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
 * Page-loader guard used by the authenticated pages (dashboard, p2p).
 *
 * TEMPORARY TESTING BYPASS — while AUTH_BYPASS=true this returns the mock
 * super-admin session instead of redirecting to /sign-in. When the bypass is
 * off it behaves exactly like the previous `requireUser()`:
 * - When `redirectTo` is set, unauthenticated users are redirected there
 *   (default '/sign-in').
 * - When `redirectTo` is null, returns null for unauthenticated users instead
 *   of redirecting (use on public pages that render differently when logged in).
 */
export async function requireBypassOrUser(redirectTo: string | null = '/sign-in') {
  // TEMPORARY testing bypass — see the note at the top of this file.
  if (AUTH_BYPASS_ENABLED) {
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
 * Page-loader guard used by the role-gated pages (admin, super-admin).
 *
 * TEMPORARY TESTING BYPASS — while AUTH_BYPASS=true this returns the mock
 * super-admin session (which satisfies every role check) instead of
 * redirecting to /sign-in. When the bypass is off it behaves exactly like the
 * previous `requireRole()`:
 * - Unauthenticated users are redirected to `/sign-in`.
 * - Authenticated users without the required role are redirected to
 *   `/dashboard` (the default post-login page).
 */
export async function requireBypassOrRole(minRole: Role) {
  // TEMPORARY testing bypass — see the note at the top of this file.
  // Returns a mock super-admin, which satisfies every role check.
  if (AUTH_BYPASS_ENABLED) {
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

// Backwards-compatible aliases used by older call sites (if any). When the
// bypass is ON they short-circuit like the guards above; when it is OFF they
// perform the real checks. Kept so removing the bypass later is a one-line
// change per alias.

/** @deprecated Use requireBypassOrUser — kept for compatibility. */
export async function requireUser(redirectTo: string | null = '/sign-in') {
  if (AUTH_BYPASS_ENABLED) {
    return bypassSession()
  }
  return requireBypassOrUser(redirectTo)
}

/** @deprecated Use requireBypassOrRole — kept for compatibility. */
export async function requireRole(minRole: Role) {
  if (AUTH_BYPASS_ENABLED) {
    return bypassSession()
  }
  return requireBypassOrRole(minRole)
}
