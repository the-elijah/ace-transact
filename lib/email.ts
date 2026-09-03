import { Resend } from 'resend'

/**
 * Resend client.
 *
 * Constructed lazily (and guarded) so that importing this module never
 * throws when RESEND_API_KEY is not set (e.g. during `next build` page-data
 * collection or local dev without env vars). When the key is missing we log
 * a warning and skip the send so email is non-fatal in non-production
 * environments. Set RESEND_API_KEY in production to enable delivery.
 */
function getResend(): Resend | null {
  const apiKey = process.env.RESEND_API_KEY
  if (!apiKey) {
    return null
  }
  return new Resend(apiKey)
}

export async function sendVerificationEmail(
  email: string,
  name: string,
  verificationUrl: string
) {
  const resend = getResend()
  if (!resend) {
    console.warn(
      '[AceTransact] RESEND_API_KEY is not set — skipping verification email to ' +
        email
    )
    return
  }

  try {
    await resend.emails.send({
      from: process.env.RESEND_FROM_EMAIL || 'onboarding@resend.dev',
      to: email,
      subject: 'Verify your AceTransact email',
      html: getVerificationEmailTemplate(name, verificationUrl),
    })
  } catch (error) {
    console.error('Failed to send verification email:', error)
    throw new Error('Failed to send verification email')
  }
}

function getVerificationEmailTemplate(name: string, verificationUrl: string): string {
  return `
    <!DOCTYPE html>
    <html>
      <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1">
        <style>
          body {
            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', 'Oxygen', 'Ubuntu', 'Cantarell', 'Fira Sans', 'Droid Sans', 'Helvetica Neue', sans-serif;
            background-color: #0f172a;
            color: #e2e8f0;
            padding: 20px;
          }
          .container {
            max-width: 500px;
            margin: 0 auto;
            background-color: #1e293b;
            border-radius: 16px;
            border: 1px solid #334155;
            padding: 40px;
          }
          .logo {
            text-align: center;
            margin-bottom: 30px;
          }
          .logo-icon {
            display: inline-block;
            width: 48px;
            height: 48px;
            background: linear-gradient(135deg, #10b981 0%, #3b82f6 100%);
            border-radius: 12px;
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 28px;
            font-weight: bold;
          }
          h1 {
            font-size: 24px;
            font-weight: 700;
            margin: 30px 0 10px 0;
            color: #f1f5f9;
          }
          p {
            font-size: 16px;
            line-height: 1.6;
            color: #cbd5e1;
            margin: 15px 0;
          }
          .verification-box {
            background-color: #0f172a;
            border: 2px solid #10b981;
            border-radius: 12px;
            padding: 20px;
            margin: 30px 0;
            text-align: center;
          }
          .verification-code {
            font-size: 32px;
            font-weight: 700;
            color: #10b981;
            letter-spacing: 4px;
            font-family: 'Courier New', monospace;
          }
          .button-container {
            text-align: center;
            margin: 30px 0;
          }
          .button {
            display: inline-block;
            background: linear-gradient(135deg, #10b981 0%, #059669 100%);
            color: white;
            padding: 14px 40px;
            border-radius: 50px;
            text-decoration: none;
            font-weight: 600;
            font-size: 16px;
            transition: transform 0.2s, box-shadow 0.2s;
          }
          .button:hover {
            transform: translateY(-2px);
            box-shadow: 0 8px 16px rgba(16, 185, 129, 0.4);
          }
          .footer {
            border-top: 1px solid #334155;
            margin-top: 30px;
            padding-top: 20px;
            font-size: 14px;
            color: #94a3b8;
            text-align: center;
          }
          .footer a {
            color: #10b981;
            text-decoration: none;
          }
          .code-container {
            background-color: #1e293b;
            padding: 12px;
            border-radius: 8px;
            margin-top: 10px;
            word-break: break-all;
          }
          .code {
            font-family: 'Courier New', monospace;
            font-size: 12px;
            color: #10b981;
            word-wrap: break-word;
          }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="logo">
            <div class="logo-icon">⚡</div>
          </div>

          <h1>Welcome to AceTransact, ${name}!</h1>
          <p>Thanks for signing up. To get started, please verify your email address by clicking the button below.</p>

          <div class="button-container">
            <a href="${verificationUrl}" class="button">Verify Email</a>
          </div>

          <p style="font-size: 14px; color: #94a3b8;">Or copy and paste this link in your browser:</p>
          <div class="code-container">
            <div class="code">${verificationUrl}</div>
          </div>

          <p style="font-size: 14px; color: #94a3b8; margin-top: 30px;">This link will expire in 24 hours for security reasons.</p>

          <div class="footer">
            <p>If you didn't create this account, you can safely ignore this email.</p>
            <p>© 2026 AceTransact. All rights reserved.</p>
          </div>
        </div>
      </body>
    </html>
  `
}
