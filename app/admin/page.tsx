import { requireRole } from '@/lib/auth-guards'
import AdminClient from './admin-client'

export default async function AdminPage() {
  // Admin area — requires the 'admin' role (or super_admin).
  await requireRole('admin')
  return <AdminClient />
}
