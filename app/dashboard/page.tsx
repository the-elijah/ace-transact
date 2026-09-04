import { requireBypassOrUser } from '@/lib/auth-guards'
import DashboardClient from './dashboard-client'

export default async function DashboardPage() {
  // Auth guard runs in the Node runtime (see lib/auth-guards.ts).
  // Redirects to /sign-in when the user is not authenticated — unless the
  // TEMPORARY testing bypass (AUTH_BYPASS=true) is active, in which case the
  // page renders for a mock super-admin without any login.
  await requireBypassOrUser()
  return <DashboardClient />
}
