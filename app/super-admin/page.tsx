import { requireRole } from '@/lib/auth-guards'
import SuperAdminClient from './super-admin-client'

export default async function SuperAdminPage() {
  // Super-admin area — requires the 'super_admin' role.
  await requireRole('super_admin')
  return <SuperAdminClient />
}
