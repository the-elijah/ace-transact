import { pool } from '@/lib/db'
import { auth } from '@/lib/auth'
import { headers } from 'next/headers'
import { NextRequest, NextResponse } from 'next/server'

export async function POST(request: NextRequest) {
  try {
    const headersList = await headers()
    const session = await auth.api.getSession({ headers: headersList })

    if (!session?.user) {
      return NextResponse.json(
        { message: 'Unauthorized' },
        { status: 401 }
      )
    }

    // Check if user is super admin
    const db = pool
    const client = await db.getConnection()

    try {
      const roleResult = await client.query(
        `SELECT role FROM "userRole" WHERE "userId" = $1`,
        [session.user.id]
      )

      if (roleResult.rows.length === 0 || roleResult.rows[0].role !== 'super_admin') {
        return NextResponse.json(
          { message: 'Only super admins can add admins' },
          { status: 403 }
        )
      }

      const { email, name } = await request.json()

      if (!email || !name) {
        return NextResponse.json(
          { message: 'Email and name are required' },
          { status: 400 }
        )
      }

      // Check if user exists
      const userResult = await client.query(
        `SELECT id, email FROM "user" WHERE email = $1`,
        [email]
      )

      let userId: string

      if (userResult.rows.length > 0) {
        userId = userResult.rows[0].id
      } else {
        // Create new user as pending (they'll need to sign up with this email)
        const id = `user_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`
        await client.query(
          `INSERT INTO "user" (id, email, name, "emailVerified") VALUES ($1, $2, $3, false)`,
          [id, email, name]
        )
        userId = id
      }

      // Check if user already has a role
      const existingRoleResult = await client.query(
        `SELECT role FROM "userRole" WHERE "userId" = $1`,
        [userId]
      )

      if (existingRoleResult.rows.length > 0) {
        return NextResponse.json(
          { message: 'User already has a role assigned' },
          { status: 400 }
        )
      }

      // Add admin role
      const roleId = `role_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`
      await client.query(
        `INSERT INTO "userRole" (id, "userId", role) VALUES ($1, $2, $3)`,
        [roleId, userId, 'admin']
      )

      return NextResponse.json(
        {
          message: 'Admin added successfully',
          user: { id: userId, email, name },
        },
        { status: 201 }
      )
    } finally {
      client.release()
    }
  } catch (error) {
    console.error('Error adding admin:', error)
    return NextResponse.json(
      { message: 'Failed to add admin' },
      { status: 500 }
    )
  }
}
