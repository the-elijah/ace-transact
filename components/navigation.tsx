'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { BarChart3, Home, LogOut, Menu, Repeat2, Settings, Wallet, X } from 'lucide-react'
import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { authClient } from '@/lib/auth-client'

export function Navigation() {
  const pathname = usePathname()
  const [menuOpen, setMenuOpen] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const isAuth = pathname === '/sign-in' || pathname === '/sign-up'
  const isAdmin = pathname.includes('/admin') || pathname.includes('/super-admin')

  if (isAuth) return null

  const navItems = isAdmin
    ? [
        { href: '/super-admin', icon: Settings, label: 'Admin' },
        { href: '/admin', icon: BarChart3, label: 'Disputes' },
        { href: '/dashboard', icon: Home, label: 'App' },
      ]
    : [
        { href: '/dashboard', icon: Home, label: 'Home' },
        { href: '/p2p', icon: Repeat2, label: 'Trade' },
        { href: '/portfolio', icon: BarChart3, label: 'Markets' },
        { href: '/settings', icon: Settings, label: 'Settings' },
      ]

  const handleLogout = async () => {
    setIsLoading(true)
    await authClient.signOut()
    window.location.href = '/sign-in'
  }

  return (
    <>
      <header className="sticky top-0 z-50 border-b border-border/60 bg-background/90 backdrop-blur-xl">
        <div className="mobile-shell flex h-16 items-center justify-between px-5">
          <Link href="/dashboard" className="flex items-center gap-2.5" aria-label="AceTransact home">
            <span className="flex size-8 items-center justify-center rounded-xl bg-brand text-brand-foreground">
              <Wallet className="size-4" strokeWidth={2.5} />
            </span>
            <span className="text-[15px] font-semibold tracking-tight">AceTransact</span>
          </Link>
          <Button variant="ghost" size="icon" className="size-9 rounded-full text-muted-foreground" onClick={() => setMenuOpen(!menuOpen)} aria-label="Open menu">
            {menuOpen ? <X className="size-5" /> : <Menu className="size-5" />}
          </Button>
        </div>
        {menuOpen && (
          <div className="mobile-shell border-t border-border/60 px-5 py-3">
            <Button variant="ghost" className="w-full justify-start gap-3 text-muted-foreground" onClick={handleLogout} disabled={isLoading}>
              <LogOut className="size-4" />
              {isLoading ? 'Signing out…' : 'Sign out'}
            </Button>
          </div>
        )}
      </header>
      <nav className="safe-bottom fixed inset-x-0 bottom-0 z-50 border-t border-border/70 bg-card/95 px-4 pt-2 backdrop-blur-xl md:static md:border-t-0 md:bg-transparent md:px-0 md:pt-0">
        <div className="mobile-shell flex items-center justify-around md:hidden">
          {navItems.map((item) => {
            const active = pathname === item.href || pathname.startsWith(`${item.href}/`)
            return <Link key={item.href} href={item.href} className={`flex min-w-16 flex-col items-center gap-1 py-1 text-[10px] font-medium transition-colors ${active ? 'text-brand' : 'text-muted-foreground'}`}><item.icon className="size-5" strokeWidth={active ? 2.5 : 1.8} /><span>{item.label}</span></Link>
          })}
        </div>
      </nav>
    </>
  )
}
