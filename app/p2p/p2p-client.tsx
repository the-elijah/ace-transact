'use client'

import { useState } from 'react'
import { P2PMarketplace } from '@/components/p2p-marketplace'
import { CreateTradeModal } from '@/components/create-trade-modal'
import { Plus } from 'lucide-react'
import { PageHeader, PillButton, SearchPill, StatCard } from '@/components/ace-ui'

interface P2PTrade {
  id: string
  seller: {
    name: string
    avatar: string
    rating: number
    completedTrades: number
    location: string
  }
  fromToken: string
  toToken: string
  fromAmount: string
  exchangeRate: string
  minAmount: string
  maxAmount: string
  paymentMethods: string[]
  timeLimit: string
  status: 'active' | 'expired'
  likes: number
}

export default function P2PPageClient() {
  const [isTradeModalOpen, setIsTradeModalOpen] = useState(false)
  const [selectedTrade, setSelectedTrade] = useState<P2PTrade | null>(null)

  const handleSelectTrade = (trade: P2PTrade) => {
    setSelectedTrade(trade)
    setIsTradeModalOpen(true)
  }

  const handleCloseModal = () => {
    setIsTradeModalOpen(false)
    setSelectedTrade(null)
  }

  return (
    <main className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
      <PageHeader
        eyebrow="Trade"
        title="Marketplace"
        subtitle="Find and execute peer-to-peer crypto trades with verified traders."
        action={
          <PillButton onClick={() => setIsTradeModalOpen(true)}>
            <Plus className="h-4 w-4" /> Create offer
          </PillButton>
        }
      />

      <div className="mb-6 grid grid-cols-2 gap-4 lg:grid-cols-4">
        <StatCard label="Active traders" value="1,247" hint="Online right now" tone="accent" />
        <StatCard label="Daily volume" value="$2.3M" hint="Across all pairs" />
        <StatCard label="Completed trades" value="8,542" hint="Last 30 days" tone="positive" />
        <StatCard label="Average rating" value="4.7/5.0" hint="Verified sellers" />
      </div>

      <SearchPill className="mb-6" placeholder="Search offers by token, trader or payment method" />

      <P2PMarketplace onSelectTrade={handleSelectTrade} />

      <CreateTradeModal
        isOpen={isTradeModalOpen}
        onClose={handleCloseModal}
        sellerName={selectedTrade?.seller.name}
        fromToken={selectedTrade?.fromToken}
        toToken={selectedTrade?.toToken}
        exchangeRate={selectedTrade?.exchangeRate}
      />
    </main>
  )
}
