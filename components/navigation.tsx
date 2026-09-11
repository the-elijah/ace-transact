'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState } from 'react'
import { BarChart3, Lock, LogOut, ShoppingCart, TrendingUp, Wallet } from 'lucide-react'
import { authClient } from '@/lib/auth-client'

/**
 * Glass top bar (wordmark + cart + avatar) and the vertical navigation rail
 * with rotated labels, as shown in the reference screens.
 */

const RAIL_ITEMS = [
  { href: '/dashboard', label: 'Dashboard', icon: Wallet },
  { href: '/p2p', label: 'P2P Market', icon: TrendingUp },
  { href: '/admin', label: 'Admin', icon: BarChart3 },
  { href: '/super-admin', label: 'Super Admin', icon: Lock },
]

export function Navigation() {
  const [isLoading, setIsLoading] = useState(false)

  const handleLogout = async () => {
    setIsLoading(true)
    try {
      const result = await authClient.signOut()
      if (result?.error) {
        // No real session to end — most likely the TEMPORARY testing bypass
        // (AUTH_BYPASS=true) is active. Stay inside the app instead of
        // bouncing to an auth screen. Remove with the bypass once testing is
        // done.
        window.location.href = '/dashboard'
        return
      }
      // Real sign-out succeeded — back to the auth screen (production path).
      window.location.href = '/sign-in'
    } catch (error) {
      console.error('Logout failed:', error)
      // Same as above: no usable session (e.g. bypass active) — stay in-app.
      window.location.href = '/dashboard'
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <header className="ace-topbar">
      <div className="ace-topbar-inner">
        <Link href="/dashboard" className="ace-brand">
          <span className="ace-brand-mark">⚡</span>
          <span className="ace-brand-name">AceTransact</span>
        </Link>

        <div className="ace-topbar-actions">
          <Link href="/p2p" className="ace-icon-btn" aria-label="Marketplace">
            <ShoppingCart className="h-[18px] w-[18px]" />
          </Link>
          <button
            type="button"
            onClick={handleLogout}
            disabled={isLoading}
            aria-label="Sign out"
            className="ace-icon-btn disabled:opacity-50"
          >
            <LogOut className="h-[18px] w-[18px]" />
          </button>
          <span className="ace-avatar" aria-hidden>
            AT
          </span>
        </div>
      </div>
    </header>
  )
}

/**
 * Vertical navigation rail — rotated labels behind a white divider line, with
 * the active route sitting in a translucent clay pill (reference screens).
 */
export function AceRail() {
  const pathname = usePathname()

  return (
    <nav className="ace-rail" aria-label="Primary">
      {RAIL_ITEMS.map((item) => {
        const isActive = pathname === item.href || pathname.startsWith(item.href + '/')
        return (
          <Link key={item.href} href={item.href} className="ace-rail-item" data-active={isActive}>
            {isActive ? <span className="ace-rail-pill" aria-hidden /> : null}
            <span className="ace-rail-label">{item.label}</span>
          </Link>
        )
      })}
    </nav>
  )
}
