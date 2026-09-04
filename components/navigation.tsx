'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Wallet, TrendingUp, BarChart3, Lock, Settings, LogOut } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { authClient } from '@/lib/auth-client'
import { useState } from 'react'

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
  const navItems = isAdmin
    ? [
        { href: '/super-admin', icon: Lock, label: 'Admin Panel' },
        { href: '/admin', icon: BarChart3, label: 'Disputes' },
        { href: '/dashboard', icon: Wallet, label: 'Dashboard' },
      ]
    : [
        { href: '/dashboard', icon: Wallet, label: 'Dashboard' },
        { href: '/p2p', icon: TrendingUp, label: 'P2P Trading' },
        { href: '/portfolio', icon: BarChart3, label: 'Portfolio' },
      ]

  return (
    <nav className="sticky top-0 z-50 border-b border-slate-800/80 bg-slate-950/80 backdrop-blur-xl">
      <div className="mx-auto max-w-7xl px-3 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between gap-2">
          <Link href="/dashboard" className="flex items-center gap-2 font-bold text-base sm:text-lg">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-linear-to-br from-emerald-400 to-blue-500 font-bold text-white">
              ⚡
            </div>
            <span className="text-white">AceTransact</span>
          </Link>

          <div className="flex items-center gap-1 sm:gap-2">
            <Link href="/settings">
              <Button
                variant="ghost"
                size="sm"
                className="h-9 w-9 rounded-full p-0 text-slate-400 hover:text-white"
              >
                <Settings className="h-4 w-4" />
              </Button>
            </Link>
            <Button
              size="sm"
              variant="ghost"
              onClick={handleLogout}
              disabled={isLoading}
              className="h-9 w-9 rounded-full p-0 text-slate-400 hover:text-white"
            >
              <LogOut className="h-4 w-4" />
            </Button>
          </div>
        </div>

        <div className="flex gap-2 overflow-x-auto pb-3 md:hidden">
          {navItems.map((item) => {
            const isActive = pathname === item.href || pathname.startsWith(item.href + '/')
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex min-w-max items-center gap-2 rounded-full px-3 py-2 text-sm transition-colors ${
                  isActive
                    ? 'bg-emerald-600/20 text-emerald-400'
                    : 'text-slate-400 hover:bg-slate-800 hover:text-white'
                }`}
              >
                <item.icon className="h-4 w-4" />
                <span>{item.label}</span>
              </Link>
            )
          })}
        </div>

        <div className="hidden md:flex items-center gap-1 py-2">
          {navItems.map((item) => {
            const isActive = pathname === item.href || pathname.startsWith(item.href + '/')
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-emerald-600/20 text-emerald-400'
                    : 'text-slate-400 hover:bg-slate-800 hover:text-white'
                }`}
              >
                <item.icon className="h-4 w-4" />
                <span>{item.label}</span>
              </Link>
            )
          })}
        </div>
      </div>
    </nav>
  )
}
