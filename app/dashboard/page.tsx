import { requireUser } from '@/lib/auth-guards'
import DashboardClient from './dashboard-client'

export default async function DashboardPage() {
  // Auth guard runs in the Node runtime (see lib/auth-guards.ts).
  // Redirects to /sign-in when the user is not authenticated.
  await requireUser()
  return <DashboardClient />
}
