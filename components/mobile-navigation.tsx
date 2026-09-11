'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { BarChart3, Lock, TrendingUp, Wallet } from 'lucide-react'

const ITEMS = [
  { href: '/dashboard', icon: Wallet, label: 'Home' },
  { href: '/p2p', icon: TrendingUp, label: 'P2P' },
  { href: '/admin', icon: BarChart3, label: 'Admin' },
  { href: '/super-admin', icon: Lock, label: 'Root' },
]

/** Rounded glass tab bar for small screens (matches the reference chrome). */
export function MobileNavigation() {
  const pathname = usePathname()

  return (
    <nav className="ace-tabbar" aria-label="Primary">
      {ITEMS.map((item) => {
        const isActive = pathname === item.href || pathname.startsWith(item.href + '/')
        return (
          <Link key={item.href} href={item.href} className="ace-tabbar-item" data-active={isActive}>
            <item.icon className="h-[22px] w-[22px]" />
            <span>{item.label}</span>
          </Link>
        )
      })}
    </nav>
  )
}
