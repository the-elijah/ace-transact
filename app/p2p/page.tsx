import { requireBypassOrUser } from '@/lib/auth-guards'
import P2PPageClient from './p2p-client'

export default async function P2PPage() {
  // Authenticated area — redirects to /sign-in when logged out — unless the
  // TEMPORARY testing bypass (AUTH_BYPASS=true) is active, in which case the
  // page renders for a mock super-admin without any login.
  // (The user's role is read via the client session; role-gated admin
  // actions are enforced by the Node-side guards on the admin pages.)
  await requireBypassOrUser()
  return <P2PPageClient />
}
