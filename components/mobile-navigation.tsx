'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Wallet, TrendingUp, BarChart3, Lock, Settings } from 'lucide-react'

export function MobileNavigation() {
  const pathname = usePathname()

  const navItems = [
    { href: '/dashboard', icon: Wallet, label: 'Wallet' },
    { href: '/p2p', icon: TrendingUp, label: 'P2P' },
    { href: '/portfolio', icon: BarChart3, label: 'Portfolio' },
    { href: '/admin', icon: Lock, label: 'Admin' },
    { href: '/settings', icon: Settings, label: 'Settings' },
  ]

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 border-t border-slate-800 bg-slate-950/95 backdrop-blur-lg md:hidden">
      <div className="flex items-center justify-around">
        {navItems.map((item) => {
          const isActive = pathname === item.href || pathname.startsWith(item.href + '/')
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex flex-1 flex-col items-center justify-center px-2 py-3 transition-colors ${
                isActive ? 'text-emerald-400' : 'text-slate-400 hover:text-white'
              }`}
            >
              <item.icon className="h-6 w-6" />
              <span className="mt-1 text-xs font-medium">{item.label}</span>
            </Link>
          )
        })}
      </div>
    </nav>
  )
}
