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
      await authClient.signOut()
      window.location.href = '/sign-in'
    } catch (error) {
      console.error('Logout failed:', error)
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
    <nav className="border-b border-slate-800 bg-slate-900/50 backdrop-blur-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/dashboard" className="flex items-center gap-2 font-bold text-lg">
            <div className="w-8 h-8 bg-gradient-to-br from-emerald-400 to-blue-500 rounded-lg flex items-center justify-center text-white font-bold">
              ⚡
            </div>
            <span className="text-white">AceTransact</span>
          </Link>

          {/* Nav Items */}
          <div className="hidden md:flex items-center gap-1">
            {navItems.map((item) => {
              const isActive = pathname === item.href || pathname.startsWith(item.href + '/')
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`flex items-center gap-2 px-3 py-2 rounded-lg transition-colors ${
                    isActive
                      ? 'bg-emerald-600/20 text-emerald-400'
                      : 'text-slate-400 hover:text-white hover:bg-slate-700/50'
                  }`}
                >
                  <item.icon className="w-4 h-4" />
                  <span className="text-sm font-medium">{item.label}</span>
                </Link>
              )
            })}
          </div>

          {/* Right Actions */}
          <div className="flex items-center gap-4">
            <Link href="/settings">
              <Button
                variant="ghost"
                size="sm"
                className="text-slate-400 hover:text-white"
              >
                <Settings className="w-4 h-4" />
              </Button>
            </Link>
            <Button
              size="sm"
              variant="ghost"
              onClick={handleLogout}
              disabled={isLoading}
              className="text-slate-400 hover:text-white"
            >
              <LogOut className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </div>
    </nav>
  )
}
