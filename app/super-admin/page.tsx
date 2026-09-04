import { requireBypassOrRole } from '@/lib/auth-guards'
import SuperAdminClient from './super-admin-client'

export default async function SuperAdminPage() {
  // Super-admin area — requires the 'super_admin' role — unless the
  // TEMPORARY testing bypass (AUTH_BYPASS=true) is active, in which case the
  // page renders for a mock super-admin without any login.
  await requireBypassOrRole('super_admin')
  return <SuperAdminClient />
}
