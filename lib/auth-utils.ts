import { auth } from '@/lib/auth'
import { headers } from 'next/headers'
import { redirect } from 'next/navigation'
import { pool } from '@/lib/db'

export async function getCurrentUser() {
  const headersList = await headers()
  const session = await auth.api.getSession({ headers: headersList })
  return session?.user
}

export async function getUserRole(userId: string) {
  try {
    const db = pool
    const client = await db.getConnection()
    try {
      const result = await client.query(
        `SELECT role FROM "userRole" WHERE "userId" = $1 LIMIT 1`,
        [userId]
      )
      client.release()
      return result.rows[0]?.role || 'user'
    } catch {
      client.release()
      return 'user'
    }
  } catch (error) {
    console.error('Error fetching user role:', error)
    return 'user'
  }
}

export async function requireAuth() {
  const user = await getCurrentUser()
  if (!user) {
    redirect('/sign-in')
  }
  return user
}

export async function requireAdmin() {
  const user = await requireAuth()
  const role = await getUserRole(user.id)
  if (role !== 'admin' && role !== 'super_admin') {
    redirect('/dashboard')
  }
  return { user, role }
}

export async function requireSuperAdmin() {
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
