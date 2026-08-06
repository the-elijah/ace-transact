'use client'

import Link from 'next/link'
import { useState } from 'react'
import { ArrowDownLeft, ArrowUpRight, ChevronRight, Copy, Eye, EyeOff, Plus, Send, ShieldCheck, Sparkles, TrendingUp, WalletCards } from 'lucide-react'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { WalletDisplay } from '@/components/wallet-display'
import { DexSwapper } from '@/components/dex-swapper'
import { TransactionHistory } from '@/components/transaction-history'

export default function DashboardPage() {
  const [hidden, setHidden] = useState(false)
  const balance = '$6,447.32'
  const address = '0x742d35Cc6634C0532925a3b844Bc9e7595f42e1b'

  return (
    <main className="mobile-shell min-h-svh px-5 pb-28 pt-6">
      <section className="mb-7 flex items-start justify-between">
        <div>
          <p className="mb-1 text-sm text-muted-foreground">Good morning</p>
          <h1 className="text-2xl font-semibold tracking-tight">Your wallet</h1>
        </div>
        <button className="mt-1 flex size-10 items-center justify-center rounded-full bg-card text-muted-foreground" aria-label="Notifications"><Sparkles className="size-4" /></button>
      </section>

      <Card className="relative mb-5 overflow-hidden border-0 bg-brand p-5 text-brand-foreground shadow-[0_12px_40px_-18px_var(--brand)]">
        <div className="relative z-10">
          <div className="mb-7 flex items-center justify-between">
            <div className="flex items-center gap-2 text-sm font-medium"><WalletCards className="size-4" /> Total balance</div>
            <button onClick={() => setHidden(!hidden)} aria-label={hidden ? 'Show balance' : 'Hide balance'}>{hidden ? <EyeOff className="size-4" /> : <Eye className="size-4" />}</button>
          </div>
          <p className="mb-1 text-3xl font-semibold tracking-tight">{hidden ? '••••••' : balance}</p>
          <p className="flex items-center gap-1 text-sm font-medium"><TrendingUp className="size-3.5" /> +$243.21 <span className="opacity-70">(3.93%)</span></p>
          <div className="mt-7 flex items-center gap-2 rounded-xl bg-brand-foreground/10 px-3 py-2 text-xs">
            <span className="size-1.5 rounded-full bg-brand-foreground" />
            <code className="truncate opacity-80">{address.slice(0, 8)}…{address.slice(-6)}</code>
            <Copy className="ml-auto size-3.5 opacity-70" />
          </div>
        </div>
        <div className="absolute -right-10 -top-16 size-44 rounded-full border-[22px] border-brand-foreground/10" />
        <div className="absolute -bottom-24 right-10 size-48 rounded-full border-[22px] border-brand-foreground/10" />
      </Card>

      <div className="mb-7 grid grid-cols-4 gap-2">
        {[
          { label: 'Send', icon: Send, href: '/dashboard' },
          { label: 'Receive', icon: ArrowDownLeft, href: '/dashboard' },
          { label: 'Buy', icon: Plus, href: '/p2p' },
          { label: 'Sell', icon: ArrowUpRight, href: '/p2p' },
        ].map(({ label, icon: Icon, href }) => <Link key={label} href={href} className="flex flex-col items-center gap-2 text-xs text-muted-foreground"><span className="flex size-11 items-center justify-center rounded-2xl bg-card text-brand"><Icon className="size-4" /></span>{label}</Link>)}
      </div>

      <section className="mb-7">
        <div className="mb-3 flex items-center justify-between"><h2 className="text-base font-semibold">Markets</h2><Link href="/portfolio" className="flex items-center gap-1 text-xs text-brand">See all <ChevronRight className="size-3" /></Link></div>
        <div className="grid grid-cols-2 gap-3">
          <Card className="border-border/60 bg-card p-4"><div className="mb-5 flex items-center gap-2"><span className="flex size-7 items-center justify-center rounded-full bg-orange-400/15 text-xs font-bold text-orange-300">₿</span><span className="text-sm font-semibold">Bitcoin</span></div><p className="text-lg font-semibold">$67,842.10</p><p className="mt-1 text-xs text-brand">+2.48%</p></Card>
          <Card className="border-border/60 bg-card p-4"><div className="mb-5 flex items-center gap-2"><span className="flex size-7 items-center justify-center rounded-full bg-indigo-400/15 text-xs font-bold text-indigo-300">Ξ</span><span className="text-sm font-semibold">Ethereum</span></div><p className="text-lg font-semibold">$3,487.22</p><p className="mt-1 text-xs text-brand">+1.82%</p></Card>
        </div>
      </section>

      <Card className="mb-5 border-border/60 bg-card p-4"><div className="flex items-center gap-3"><span className="flex size-10 items-center justify-center rounded-xl bg-brand/15 text-brand"><ShieldCheck className="size-5" /></span><div className="flex-1"><p className="text-sm font-semibold">Account protected</p><p className="mt-0.5 text-xs text-muted-foreground">KYC review is in progress</p></div><ChevronRight className="size-4 text-muted-foreground" /></div></Card>

      <div className="space-y-5">
        <WalletDisplay address={address} balance="2.5432" tokenSymbol="ETH" />
        <DexSwapper userBalance="2.5432" />
        <TransactionHistory />
      </div>
    </main>
  )
}
