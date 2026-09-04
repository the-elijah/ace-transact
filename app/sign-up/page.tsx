import { auth } from '@/lib/auth'
import { headers } from 'next/headers'
import { redirect } from 'next/navigation'
import { AUTH_BYPASS_ENABLED } from '@/lib/auth-bypass'
import { AuthForm } from '@/components/auth-form'

export default async function SignUpPage() {
  // TEMPORARY testing bypass — while AUTH_BYPASS=true the sign-up page is
  // disabled and visitors go straight to the dashboard (see lib/auth-bypass.ts).
  if (AUTH_BYPASS_ENABLED) {
    redirect('/dashboard')
  }

  const session = await auth.api.getSession({ headers: await headers() })
  if (session?.user) redirect('/')
  return <AuthForm mode="sign-up" />
}
