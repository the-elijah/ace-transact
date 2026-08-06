import { betterAuth } from 'better-auth'
import nodemailer from 'nodemailer'
import { pool } from '@/lib/db'

const smtpPort = Number(process.env.SMTP_PORT ?? 587)
const mailer = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: smtpPort,
  secure: smtpPort === 465,
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASSWORD,
  },
})

export const auth = betterAuth({
  database: pool,
  baseURL:
    process.env.BETTER_AUTH_URL ??
    (process.env.NODE_ENV === 'production'
      ? process.env.VERCEL_PROJECT_PRODUCTION_URL
        ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
        : process.env.VERCEL_URL
          ? `https://${process.env.VERCEL_URL}`
          : process.env.V0_RUNTIME_URL
      : 'http://localhost:3000'),
  emailAndPassword: {
    enabled: true,
    autoSignIn: true,
    sendResetPassword: async ({ user, url }) => {
      await mailer.sendMail({
        from: process.env.SMTP_FROM ?? process.env.SMTP_USER,
        to: user.email,
        subject: 'Reset your AceTransact password',
        text: `Reset your password using this link: ${url}`,
        html: `
          <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #17201d">
            <h2>Reset your AceTransact password</h2>
            <p>We received a request to reset your password.</p>
            <p><a href="${url}" style="color: #08d58b; font-weight: 700">Reset password</a></p>
            <p>This link expires in one hour. If you did not request this, you can ignore this email.</p>
          </div>
        `,
      })
    },
  },
  trustedOrigins:
    process.env.NODE_ENV === 'production'
      ? [
          ...(process.env.VERCEL_URL ? [`https://${process.env.VERCEL_URL}`] : []),
          ...(process.env.VERCEL_PROJECT_PRODUCTION_URL
            ? [`https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`]
            : []),
        ]
      : [
          // Allow all localhost variants in development
          'http://localhost:3000',
          'http://localhost:3001',
          'http://localhost:3002',
          'http://localhost:3003',
          'http://localhost:3004',
          'http://localhost:5173',
          'http://localhost:5174',
          'http://localhost:5175',
          'http://127.0.0.1:3000',
          'http://127.0.0.1:5173',
          'http://localhost',
          'http://127.0.0.1',
          'localhost',
          '127.0.0.1',
          // V0 runtime URL for preview
          ...(process.env.V0_RUNTIME_URL ? [process.env.V0_RUNTIME_URL] : []),
        ],
  session: {
    expiresIn: 60 * 60 * 24 * 7, // 7 days
    updateAge: 60 * 60 * 24, // 1 day
  },
  ...(process.env.NODE_ENV === 'development'
    ? {
        advanced: {
          // In dev (v0 preview iframe), force cross-site cookies so the
          // session cookie is stored by the browser.
          defaultCookieAttributes: {
            sameSite: 'none' as const,
            secure: true,
          },
          disableOriginCheck: true,
        },
      }
    : {}),
})
