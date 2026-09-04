import { auth } from '@/lib/auth'
import { headers } from 'next/headers'
import { redirect } from 'next/navigation'
import { getClient } from '@/lib/db'
import { AUTH_BYPASS_ENABLED, BYPASS_ROLE, BYPASS_USER } from '@/lib/auth-bypass'

/**
 * TEMPORARY TESTING BYPASS — do not enable in production.
 *
 * Set `AUTH_BYPASS=true` (server-side env var) to skip real authentication
 * for UI testing. While active, the helpers below short-circuit to a mock
 * super-admin session — no session lookup and no DB query runs, and pages
 * using them never redirect to the auth screens.
 *
 * The primary gate is lib/auth-guards.ts (used by the page loaders); this
 * file's helpers are kept consistent so any page/route using them behaves
 * the same way during a bypass. Leave the env var unset to restore real
 * auth/role enforcement exactly as before. Shared state lives in
 * lib/auth-bypass.ts.
 */

export async function getCurrentUser() {
  if (AUTH_BYPASS_ENABLED) {
    return BYPASS_USER
  }
  const headersList = await headers()
  const session = await auth.api.getSession({ headers: headersList })
  return session?.user
}

export async function getUserRole(userId: string) {
  try {
    const db = await getClient()
    try {
      const result = await db.query(
        `SELECT role FROM "userRole" WHERE "userId" = $1 LIMIT 1`,
        [userId]
      )
      return result.rows[0]?.role || 'user'
    } catch {
      return 'user'
    } finally {
      db.release()
    }
  } catch (error) {
    console.error('Error fetching user role:', error)
    return 'user'
  }
}

export async function requireAuth() {
  if (AUTH_BYPASS_ENABLED) {
    return BYPASS_USER
  }
  const user = await getCurrentUser()
  if (!user) {
    redirect('/sign-in')
  }
  return user
}

export async function requireAdmin() {
  if (AUTH_BYPASS_ENABLED) {
    return { user: BYPASS_USER, role: BYPASS_ROLE }
  }
  const user = await requireAuth()
  const role = await getUserRole(user.id)
  if (role !== 'admin' && role !== 'super_admin') {
    redirect('/dashboard')
  }
  return { user, role }
}

export async function requireSuperAdmin() {
  if (AUTH_BYPASS_ENABLED) {
    return { user: BYPASS_USER, role: BYPASS_ROLE }
  }
  const user = await requireAuth()
  const role = await getUserRole(user.id)
  if (role !== 'super_admin') {
    redirect('/dashboard')
  }
  return { user, role }
}

export async function checkAdminAccess(userId: string) {
  const role = await getUserRole(userId)
  return role === 'admin' || role === 'super_admin'
}

export async function checkSuperAdminAccess(userId: string) {
  const role = await getUserRole(userId)
  return role === 'super_admin'
}
