'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Wallet, TrendingUp, BarChart3, Lock, Settings } from 'lucide-react'

const ITEMS = [
  { href: '/dashboard', icon: Wallet, label: 'Portfolio' },
  { href: '/p2p', icon: TrendingUp, label: 'Market' },
  { href: '/admin', icon: BarChart3, label: 'Business' },
  { href: '/super-admin', icon: Lock, label: 'Control' },
  { href: '/settings', icon: Settings, label: 'Settings' },
]

export function MobileNavigation() {
  const pathname = usePathname()

  return (
    <nav
      aria-label="Primary"
      className="fixed bottom-3 left-3 right-3 z-50 md:hidden"
    >
      <div className="ace-glass-strong flex items-center justify-around rounded-[26px] px-1.5 py-2 shadow-[0_20px_40px_-20px_rgba(20,6,2,.9)]">
        {ITEMS.map((item) => {
          const isActive =
            pathname === item.href || pathname.startsWith(item.href + '/')
          return (
            <Link
              key={item.href}
              href={item.href}
              aria-current={isActive ? 'page' : undefined}
              className={`flex min-w-0 flex-1 flex-col items-center gap-1 rounded-[18px] px-1 py-1.5 transition ${
                isActive ? 'bg-white/85' : ''
              }`}
            >
              <item.icon
                className={`h-[18px] w-[18px] ${
                  isActive ? 'text-[#1c1310]' : 'text-[#fff7f0]/70'
                }`}
              />
              <span
                className={`truncate text-[0.62rem] font-semibold ${
                  isActive ? 'text-[#1c1310]' : 'text-[#fff7f0]/70'
                }`}
              >
                {item.label}
              </span>
            </Link>
          )
        })}
      </div>
    </nav>
  )
}
