'use client'

import { useState } from 'react'
import { Plus, Search, ShieldCheck, SlidersHorizontal, TrendingUp } from 'lucide-react'
import { P2PMarketplace } from '@/components/p2p-marketplace'
import { CreateTradeModal } from '@/components/create-trade-modal'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'

type P2PTrade = { id: string; seller: { name: string; avatar: string; rating: number; completedTrades: number; location: string }; fromToken: string; toToken: string; fromAmount: string; exchangeRate: string; minAmount: string; maxAmount: string; paymentMethods: string[]; timeLimit: string; status: 'active' | 'expired'; likes: number }

export default function P2PPage() {
  const [isTradeModalOpen, setIsTradeModalOpen] = useState(false)
  const [selectedTrade, setSelectedTrade] = useState<P2PTrade | null>(null)
  return <main className="mobile-shell min-h-svh px-5 pb-28 pt-6"><section className="mb-6 flex items-center justify-between"><div><p className="mb-1 text-sm text-muted-foreground">Marketplace</p><h1 className="text-2xl font-semibold tracking-tight">Buy & sell crypto</h1></div><Button size="icon" className="size-10 rounded-full bg-brand text-brand-foreground hover:bg-brand/90" onClick={() => setIsTradeModalOpen(true)} aria-label="Create offer"><Plus className="size-5" /></Button></section>
    <Card className="mb-5 border-border/60 bg-card p-4"><div className="flex items-center gap-3"><Search className="size-4 text-muted-foreground" /><span className="text-sm text-muted-foreground">Search offers</span><SlidersHorizontal className="ml-auto size-4 text-muted-foreground" /></div></Card>
    <div className="mb-6 grid grid-cols-3 gap-2"><div className="rounded-xl bg-card p-3"><p className="text-[10px] text-muted-foreground">Traders</p><p className="mt-1 text-lg font-semibold">1,247</p></div><div className="rounded-xl bg-card p-3"><p className="text-[10px] text-muted-foreground">Volume</p><p className="mt-1 text-lg font-semibold">$2.3M</p></div><div className="rounded-xl bg-card p-3"><p className="text-[10px] text-muted-foreground">Trust</p><p className="mt-1 flex items-center gap-1 text-lg font-semibold text-brand">4.7 <ShieldCheck className="size-3.5" /></p></div></div>
    <div className="mb-4 flex items-center gap-2"><span className="rounded-full bg-brand px-3 py-1 text-xs font-semibold text-brand-foreground">Buy</span><span className="rounded-full bg-secondary px-3 py-1 text-xs text-muted-foreground">Sell</span><span className="ml-auto flex items-center gap-1 text-xs text-muted-foreground"><TrendingUp className="size-3.5 text-brand" /> Best price</span></div>
    <P2PMarketplace onSelectTrade={(trade) => { setSelectedTrade(trade); setIsTradeModalOpen(true) }} />
    <CreateTradeModal isOpen={isTradeModalOpen} onClose={() => { setIsTradeModalOpen(false); setSelectedTrade(null) }} sellerName={selectedTrade?.seller.name} fromToken={selectedTrade?.fromToken} toToken={selectedTrade?.toToken} exchangeRate={selectedTrade?.exchangeRate} />
  </main>
}
