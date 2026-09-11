'use client'

import { useState } from 'react'
import { Plus } from 'lucide-react'
import { P2PMarketplace, type P2PTrade } from '@/components/p2p-marketplace'
import { CreateTradeModal } from '@/components/create-trade-modal'
import { PageHeader, PillButton, StatCard } from '@/components/ace-ui'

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
    <div className="ace-page space-y-6">
      <PageHeader
        eyebrow="Discover"
        title="P2P Marketplace"
        subtitle="Find and execute peer-to-peer crypto trades with verified traders."
        search="Search offers"
        action={
          <PillButton className="h-11 px-6">
            <Plus className="h-4 w-4" />
            Create offer
          </PillButton>
        }
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard label="Active traders" value="1,247" hint="+38 this week" />
        <StatCard label="Daily volume" value="$2.3M" hint="Last 24 hours" />
        <StatCard label="Completed trades" value="8,542" hint="All time" />
        <StatCard label="Avg rating" value="4.7/5.0" hint="Across all sellers" />
      </div>

      <P2PMarketplace onSelectTrade={handleSelectTrade} />

      <CreateTradeModal
        isOpen={isTradeModalOpen}
        onClose={handleCloseModal}
        sellerName={selectedTrade?.seller.name}
        fromToken={selectedTrade?.fromToken}
        toToken={selectedTrade?.toToken}
        exchangeRate={selectedTrade?.exchangeRate}
      />
    </div>
  )
}
