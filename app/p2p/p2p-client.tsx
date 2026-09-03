'use client'

import { useState } from 'react'
import { P2PMarketplace } from '@/components/p2p-marketplace'
import { CreateTradeModal } from '@/components/create-trade-modal'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Plus, TrendingUp } from 'lucide-react'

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
    <main className="min-h-screen bg-slate-950 text-white">
      {/* Header */}
      <div className="border-b border-slate-800 bg-slate-900/50 backdrop-blur-sm sticky top-16 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-white flex items-center gap-2">
                <TrendingUp className="w-8 h-8 text-emerald-400" />
                P2P Marketplace
              </h1>
              <p className="text-slate-400 mt-1">Find and execute peer-to-peer crypto trades with verified traders.</p>
            </div>
            <Button className="bg-emerald-600 hover:bg-emerald-700 text-white gap-2">
              <Plus className="w-4 h-4" />
              Create Offer
            </Button>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <Card className="bg-slate-800 border-slate-700 p-6">
            <p className="text-sm text-slate-400 mb-2">Active Traders</p>
            <p className="text-3xl font-bold text-emerald-400">1,247</p>
          </Card>
          <Card className="bg-slate-800 border-slate-700 p-6">
            <p className="text-sm text-slate-400 mb-2">Daily Volume</p>
            <p className="text-3xl font-bold text-blue-400">$2.3M</p>
          </Card>
          <Card className="bg-slate-800 border-slate-700 p-6">
            <p className="text-sm text-slate-400 mb-2">Completed Trades</p>
            <p className="text-3xl font-bold text-purple-400">8,542</p>
          </Card>
          <Card className="bg-slate-800 border-slate-700 p-6">
            <p className="text-sm text-slate-400 mb-2">Avg Rating</p>
            <p className="text-3xl font-bold text-amber-400">4.7/5.0</p>
          </Card>
        </div>

        {/* Marketplace */}
        <P2PMarketplace onSelectTrade={handleSelectTrade} />
      </div>

      {/* Trade Modal */}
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
