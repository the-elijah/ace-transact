import { requireBypassOrRole } from '@/lib/auth-guards'
import AdminClient from './admin-client'

export default async function AdminPage() {
  // Admin area — requires the 'admin' role (or super_admin) — unless the
  // TEMPORARY testing bypass (AUTH_BYPASS=true) is active, in which case the
  // page renders for a mock super-admin without any login.
  await requireBypassOrRole('admin')
  return <AdminClient />
}
