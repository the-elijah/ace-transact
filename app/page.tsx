import { redirect } from 'next/navigation'
import { auth } from '@/lib/auth'
import { headers } from 'next/headers'

export default async function HomePage() {
  const headersList = await headers()
  const session = await auth.api.getSession({ headers: headersList })

  if (session?.user) {
    redirect('/dashboard')
  } else {
    redirect('/sign-in')
  }
}
