import { requireUser } from '@/lib/auth-guards'
import P2PPageClient from './p2p-client'

export default async function P2PPage() {
  // Authenticated area — redirects to /sign-in when logged out.
  // (The user's role is read via the client session; role-gated admin
  // actions are enforced by the Node-side guards on the admin pages.)
  await requireUser()
  return <P2PPageClient />
}
