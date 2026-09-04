import { redirect } from 'next/navigation'
import { AUTH_BYPASS_ENABLED } from '@/lib/auth-bypass'
import { VerifyEmailView } from './verify-email-view'

export default async function VerifyEmailPage() {
  // TEMPORARY testing bypass — while AUTH_BYPASS=true email verification is
  // skipped (the mock test user is already verified) so visitors are sent
  // straight to the dashboard instead of an auth screen (see lib/auth-bypass.ts).
  if (AUTH_BYPASS_ENABLED) {
    redirect('/dashboard')
  }

  return <VerifyEmailView />
}
