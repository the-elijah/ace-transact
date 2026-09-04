import { redirect } from 'next/navigation'
import { auth } from '@/lib/auth'
import { headers } from 'next/headers'
import { AUTH_BYPASS_ENABLED } from '@/lib/auth-bypass'

export default async function HomePage() {
  // TEMPORARY testing bypass — while AUTH_BYPASS=true the root route skips the
  // session lookup and goes straight to the dashboard (see lib/auth-bypass.ts).
  if (AUTH_BYPASS_ENABLED) {
    redirect('/dashboard')
  }

  const headersList = await headers()
  const session = await auth.api.getSession({ headers: headersList })

  if (session?.user) {
    redirect('/dashboard')
  } else {
    redirect('/sign-in')
  }
}
