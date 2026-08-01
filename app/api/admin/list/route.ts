import { pool } from '@/lib/db'
import { auth } from '@/lib/auth'
import { headers } from 'next/headers'
import { NextRequest, NextResponse } from 'next/server'

/**
 * GET: List all admins
 * DELETE: Remove an admin (only super admin)
 */

export async function GET(request: NextRequest) {
  try {
    const headersList = await headers()
    const session = await auth.api.getSession({ headers: headersList })

    if (!session?.user) {
      return NextResponse.json(
        { message: 'Unauthorized' },
        { status: 401 }
      )
    }

    const db = pool
    const client = await db.getConnection()

    try {
      // Check if user is super admin
      const roleResult = await client.query(
        `SELECT role FROM "userRole" WHERE "userId" = $1`,
        [session.user.id]
      )

      if (roleResult.rows.length === 0 || roleResult.rows[0].role !== 'super_admin') {
        return NextResponse.json(
          { message: 'Only super admins can view admin list' },
          { status: 403 }
        )
      }

      // Get all admins and super admins
      const adminsResult = await client.query(
        `SELECT u.id, u.email, u.name, u."emailVerified", u."createdAt", ur.role
         FROM "user" u
         JOIN "userRole" ur ON u.id = ur."userId"
         WHERE ur.role IN ('admin', 'super_admin')
         ORDER BY ur.role DESC, u."createdAt" DESC`
      )

      return NextResponse.json({
        admins: adminsResult.rows,
      })
    } finally {
      client.release()
    }
  } catch (error) {
    console.error('Error fetching admins:', error)
    return NextResponse.json(
      { message: 'Failed to fetch admins' },
      { status: 500 }
    )
  }
}

export async function DELETE(request: NextRequest) {
  try {
    const headersList = await headers()
    const session = await auth.api.getSession({ headers: headersList })

    if (!session?.user) {
      return NextResponse.json(
        { message: 'Unauthorized' },
        { status: 401 }
      )
    }

    const db = pool
    const client = await db.getConnection()

    try {
      // Check if user is super admin
      const roleResult = await client.query(
        `SELECT role FROM "userRole" WHERE "userId" = $1`,
        [session.user.id]
      )

      if (roleResult.rows.length === 0 || roleResult.rows[0].role !== 'super_admin') {
        return NextResponse.json(
          { message: 'Only super admins can remove admins' },
          { status: 403 }
        )
      }

      const { adminId } = await request.json()

      if (!adminId) {
        return NextResponse.json(
          { message: 'Admin ID is required' },
          { status: 400 }
        )
      }

      // Prevent removing super admins
      const adminRoleResult = await client.query(
        `SELECT role FROM "userRole" WHERE "userId" = $1`,
        [adminId]
      )

      if (adminRoleResult.rows.length === 0) {
        return NextResponse.json(
          { message: 'Admin not found' },
          { status: 404 }
        )
      }

      if (adminRoleResult.rows[0].role === 'super_admin') {
        return NextResponse.json(
          { message: 'Cannot remove super admin role' },
          { status: 400 }
        )
      }

      // Remove admin role
      await client.query(
        `DELETE FROM "userRole" WHERE "userId" = $1`,
        [adminId]
      )

      return NextResponse.json({
        message: 'Admin removed successfully',
      })
    } finally {
      client.release()
    }
  } catch (error) {
    console.error('Error removing admin:', error)
    return NextResponse.json(
      { message: 'Failed to remove admin' },
      { status: 500 }
    )
  }
}
