'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import {
  Wallet,
  TrendingUp,
  BarChart3,
  Lock,
  Settings,
  LogOut,
  Search,
  Bell,
} from 'lucide-react'
import { authClient } from '@/lib/auth-client'
import { useState } from 'react'

const USER_ITEMS = [
  { href: '/dashboard', icon: Wallet, label: 'Portfolio' },
  { href: '/p2p', icon: TrendingUp, label: 'Marketplace' },
  { href: '/settings', icon: Settings, label: 'Settings' },
]

const ADMIN_ITEMS = [
  { href: '/super-admin', icon: Lock, label: 'Control' },
  { href: '/admin', icon: BarChart3, label: 'Business' },
  { href: '/dashboard', icon: Wallet, label: 'Portfolio' },
]

export function Navigation() {
  const pathname = usePathname()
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

  const isAdmin = pathname.includes('/admin') || pathname.includes('/super-admin')
  const navItems = isAdmin ? ADMIN_ITEMS : USER_ITEMS

  return (
    <>
      {/* ---------------------------------------------------------------- */}
      {/* Top bar                                                          */}
      {/* ---------------------------------------------------------------- */}
      <header className="sticky top-0 z-50 px-3 pt-3 sm:px-5 sm:pt-4">
        <div className="ace-glass mx-auto flex h-14 max-w-6xl items-center gap-3 rounded-full px-3 sm:h-16 sm:gap-4 sm:px-5">
          <Link href="/dashboard" className="flex shrink-0 items-center gap-2.5">
            <span
              className="flex h-9 w-9 items-center justify-center rounded-full text-base font-extrabold sm:h-10 sm:w-10 sm:text-lg"
              style={{
                background: 'linear-gradient(145deg, #8c6f58 0%, #6f5541 100%)',
                color: '#fff7f0',
                boxShadow: '0 10px 20px -10px rgba(44,12,4,.7)',
              }}
            >
              A
            </span>
            <span className="ace-on-dark hidden text-[1.05rem] font-bold tracking-tight sm:block">
              AceTransact
            </span>
          </Link>

          {/* Search pill (reference: white rounded search field). */}
          <div className="relative mx-auto hidden w-full max-w-md items-center md:flex">
            <Search className="pointer-events-none absolute left-4 h-4 w-4 text-[#b3a397]" />
            <div className="h-11 w-full rounded-full bg-white pl-11 pr-4 text-[0.95rem] leading-[2.75rem] text-[#b3a397] shadow-[0_14px_30px_-18px_rgba(44,12,4,.8)]">
              Search
            </div>
          </div>

          <div className="ml-auto flex shrink-0 items-center gap-1.5 sm:gap-2">
            <button
              type="button"
              aria-label="Notifications"
              className="ace-glass-strong flex h-9 w-9 items-center justify-center rounded-full transition hover:brightness-110 sm:h-10 sm:w-10"
            >
              <Bell className="h-4 w-4 text-[#fff7f0]" />
            </button>
            <button
              type="button"
              onClick={handleLogout}
              disabled={isLoading}
              aria-label="Sign out"
              className="ace-glass-strong flex h-9 w-9 items-center justify-center rounded-full transition hover:brightness-110 disabled:opacity-50 sm:h-10 sm:w-10"
            >
              <LogOut className="h-4 w-4 text-[#fff7f0]" />
            </button>
            <span
              className="flex h-9 w-9 items-center justify-center rounded-full text-sm font-bold sm:h-10 sm:w-10"
              style={{ background: '#d2b48c', color: '#1c1310' }}
            >
              AC
            </span>
          </div>
        </div>
      </header>

      {/* ---------------------------------------------------------------- */}
      {/* Vertical glass rail (reference: rotated side navigation)         */}
      {/* ---------------------------------------------------------------- */}
      <nav
        aria-label="Primary"
        className="fixed left-3 top-1/2 z-40 hidden -translate-y-1/2 md:block lg:left-4"
      >
        <div className="ace-glass flex flex-col items-center gap-2 rounded-[28px] py-4">
          {navItems.map((item) => {
            const isActive =
              pathname === item.href || pathname.startsWith(item.href + '/')
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive ? 'page' : undefined}
                className={`group flex w-14 flex-col items-center gap-2 rounded-[20px] py-3 transition ${
                  isActive ? 'ace-glass-strong' : 'hover:bg-white/10'
                }`}
              >
                <item.icon
                  className={`h-[18px] w-[18px] ${isActive ? 'text-[#fff7f0]' : 'text-[#fff7f0]/60'}`}
                />
                <span
                  className={`ace-rail-label text-[0.7rem] font-semibold uppercase ${
                    isActive ? 'text-[#fff7f0]' : 'text-[#fff7f0]/60'
                  }`}
                >
                  {item.label}
                </span>
              </Link>
            )
          })}
        </div>
      </nav>
    </>
  )
}
