import { pool } from '@/lib/db'
import { verification, user } from '@/lib/db/schema'
import { eq } from 'drizzle-orm'
import { NextRequest, NextResponse } from 'next/server'

export async function POST(request: NextRequest) {
  try {
    const { token } = await request.json()

    if (!token) {
      return NextResponse.json(
        { message: 'Token is required' },
        { status: 400 }
      )
    }

    const db = pool
    const client = await db.getConnection()

    try {
      // Find the verification record
      const verificationRecord = await client.query(
        `SELECT * FROM verification WHERE value = $1 AND "expiresAt" > NOW()`,
        [token]
      )

      if (verificationRecord.rows.length === 0) {
        return NextResponse.json(
          { message: 'Invalid or expired verification token' },
          { status: 400 }
        )
      }

      const record = verificationRecord.rows[0]
      const email = record.identifier

      // Update user to mark email as verified
      await client.query(
        `UPDATE "user" SET "emailVerified" = true, "updatedAt" = NOW() WHERE email = $1`,
        [email]
      )

      // Delete the verification record
      await client.query(
        `DELETE FROM verification WHERE value = $1`,
        [token]
      )

      return NextResponse.json(
        { message: 'Email verified successfully' },
        { status: 200 }
      )
    } finally {
      client.release()
    }
  } catch (error) {
    console.error('Email verification error:', error)
    return NextResponse.json(
      { message: 'Failed to verify email' },
      { status: 500 }
    )
  }
}
