/**
 * TEMPORARY TESTING BYPASS — do not enable in production.
 *
 * This module is the single source of truth for the test-mode auth bypass.
 *
 * How to use it (testing only):
 *   - Enable  -> set the server-side env var `AUTH_BYPASS=true` and redeploy.
 *   - Disable -> set it to any other value, or delete the variable entirely;
 *                production auth behavior is then exactly as before.
 *
 * While the bypass is ON:
 *   - /sign-in and /sign-up redirect straight to /dashboard (no auth screen).
 *   - The root route and every protected page treat the visitor as an
 *     authenticated super-admin, so /dashboard, /p2p, /admin and
 *     /super-admin all render without logging in or touching the database.
 *
 * The flag is intentionally server-side only (not NEXT_PUBLIC_), so it never
 * ships to the browser. Remove this file (or simply leave the env var unset)
 * to restore the real auth flow exactly as before.
 */

export const AUTH_BYPASS_ENABLED = process.env.AUTH_BYPASS === 'true'

export type BypassRole = 'user' | 'admin' | 'super_admin'

/** Mock user returned while the testing bypass is active. */
export const BYPASS_USER = {
  id: 'auth-bypass-user',
  name: 'Test User',
  email: 'test@acelocal.dev',
  emailVerified: true,
  image: null,
  createdAt: new Date(),
}

/** Mock super-admin role while the testing bypass is active. */
export const BYPASS_ROLE: BypassRole = 'super_admin'

export function bypassSession() {
  return { user: BYPASS_USER, session: { id: 'auth-bypass-session' }, role: BYPASS_ROLE }
}
