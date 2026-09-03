import { getClient } from '@/lib/db'
import { auth } from '@/lib/auth'
import { headers } from 'next/headers'
import { NextRequest, NextResponse } from 'next/server'

/**
 * Initialize super admin account
 * Only works if no super admin exists yet
 */
export async function POST(request: NextRequest) {
  try {
    const client = await getClient()

    try {
      // Check if super admin already exists
      const superAdminCheck = await client.query(
        `SELECT "userId" FROM "userRole" WHERE role = 'super_admin' LIMIT 1`
      )

      if (superAdminCheck.rows.length > 0) {
        return NextResponse.json(
          { message: 'Super admin already exists. Use the admin panel to manage roles.' },
          { status: 400 }
        )
      }

      const { email, name, password } = await request.json()

      if (!email || !name || !password) {
        return NextResponse.json(
          { message: 'Email, name, and password are required' },
          { status: 400 }
        )
      }

      // Use better-auth to sign up
      // Note: typed as a minimal callable because the auto-generated
      // better-auth endpoint types can reject valid sign-up bodies
      // depending on the zod version pnpm resolved for better-call.
      const headersList = await headers()
      const signUp = auth.api.signUpEmail as unknown as (body: {
        email: string
        password: string
        name: string
        headers?: HeadersInit
      }) => Promise<{
        token: string | null
        user: { id: string; name: string; email: string } | null
      } | null>
      const response = await signUp({
        email,
        password,
        name,
        headers: headersList,
      })

      if (!response || !response.user?.id) {
        return NextResponse.json(
          { message: 'Failed to create super admin account' },
          { status: 400 }
        )
      }

      const userId = response.user.id

      // Verify email automatically for super admin
      await client.query(
        `UPDATE "user" SET "emailVerified" = true WHERE id = $1`,
        [userId]
      )

      // Assign super admin role
      const roleId = `role_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`
      await client.query(
        `INSERT INTO "userRole" (id, "userId", role) VALUES ($1, $2, $3)`,
        [roleId, userId, 'super_admin']
      )

      return NextResponse.json(
        {
          message: 'Super admin created successfully',
          user: response.user,
        },
        { status: 201 }
      )
    } finally {
      client.release()
    }
  } catch (error) {
    console.error('Error creating super admin:', error)
    return NextResponse.json(
      { message: 'Failed to create super admin' },
      { status: 500 }
    )
  }
}
