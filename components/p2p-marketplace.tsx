'use client'

import { useState } from 'react'
import { Heart, MessageCircle, TrendingUp, MapPin, Award } from 'lucide-react'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'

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

const MOCK_TRADES: P2PTrade[] = [
  {
    id: '1',
    seller: {
      name: 'CryptoTrader_001',
      avatar: '👤',
      rating: 4.8,
      completedTrades: 342,
      location: 'US',
    },
    fromToken: 'ETH',
    toToken: 'USDT',
    fromAmount: '10',
    exchangeRate: '2543.21',
    minAmount: '0.5',
    maxAmount: '5',
    paymentMethods: ['Bank Transfer', 'PayPal'],
    timeLimit: '30 mins',
    status: 'active',
    likes: 24,
  },
  {
    id: '2',
    seller: {
      name: 'BlockchainPro',
      avatar: '👤',
      rating: 4.9,
      completedTrades: 521,
      location: 'EU',
    },
    fromToken: 'USDC',
    toToken: 'ETH',
    fromAmount: '5000',
    exchangeRate: '0.000393',
    minAmount: '1000',
    maxAmount: '10000',
    paymentMethods: ['SEPA', 'Wire'],
    timeLimit: '45 mins',
    status: 'active',
    likes: 18,
  },
  {
    id: '3',
    seller: {
      name: 'TrustME_Trader',
      avatar: '👤',
      rating: 4.7,
      completedTrades: 278,
      location: 'CA',
    },
    fromToken: 'DAI',
    toToken: 'USDT',
    fromAmount: '2000',
    exchangeRate: '1.001',
    minAmount: '500',
    maxAmount: '3000',
    paymentMethods: ['Bank Transfer'],
    timeLimit: '60 mins',
    status: 'active',
    likes: 12,
  },
]

interface P2PMarketplaceProps {
  onSelectTrade?: (trade: P2PTrade) => void
}

export function P2PMarketplace({ onSelectTrade }: P2PMarketplaceProps) {
  const [filteredTrades, setFilteredTrades] = useState<P2PTrade[]>(MOCK_TRADES)
  const [fromFilter, setFromFilter] = useState('ETH')
  const [toFilter, setToFilter] = useState('USDT')

  return (
    <div className="space-y-6">
      {/* Filters */}
      <Card className="bg-slate-800 border-slate-700 p-6">
        <h3 className="text-lg font-semibold text-white mb-4">Filter Trades</h3>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div>
            <label className="text-sm text-slate-400 mb-2 block">From Token</label>
            <select
              value={fromFilter}
              onChange={(e) => setFromFilter(e.target.value)}
              className="w-full bg-slate-700 border border-slate-600 rounded-lg px-3 py-2 text-white"
            >
              <option>ETH</option>
              <option>USDT</option>
              <option>USDC</option>
              <option>DAI</option>
            </select>
          </div>
          <div>
            <label className="text-sm text-slate-400 mb-2 block">To Token</label>
            <select
              value={toFilter}
              onChange={(e) => setToFilter(e.target.value)}
              className="w-full bg-slate-700 border border-slate-600 rounded-lg px-3 py-2 text-white"
            >
              <option>USDT</option>
              <option>ETH</option>
              <option>USDC</option>
              <option>DAI</option>
            </select>
          </div>
          <div>
            <label className="text-sm text-slate-400 mb-2 block">Min Rating</label>
            <select className="w-full bg-slate-700 border border-slate-600 rounded-lg px-3 py-2 text-white">
              <option>Any</option>
              <option>4.0+</option>
              <option>4.5+</option>
              <option>4.8+</option>
            </select>
          </div>
          <div>
            <label className="text-sm text-slate-400 mb-2 block">Payment Method</label>
            <select className="w-full bg-slate-700 border border-slate-600 rounded-lg px-3 py-2 text-white">
              <option>All</option>
              <option>Bank Transfer</option>
              <option>PayPal</option>
              <option>Wire</option>
            </select>
          </div>
        </div>
      </Card>

      {/* Trades List */}
      <div className="space-y-4">
        {MOCK_TRADES.map((trade) => (
          <Card key={trade.id} className="bg-slate-800 border-slate-700 p-6 hover:border-emerald-500/50 transition-colors cursor-pointer" onClick={() => onSelectTrade?.(trade)}>
            <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
              {/* Seller Info */}
              <div className="md:col-span-1">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-400 to-pink-400 flex items-center justify-center text-lg">
                    {trade.seller.avatar}
                  </div>
                  <div className="flex-1">
                    <p className="font-semibold text-white text-sm">{trade.seller.name}</p>
                    <div className="flex items-center gap-1">
                      <Award className="w-3 h-3 text-amber-400" />
                      <span className="text-xs text-amber-400">{trade.seller.rating}</span>
                    </div>
                  </div>
                </div>
                <div className="text-xs text-slate-400 space-y-1">
                  <p>Trades: {trade.seller.completedTrades}</p>
                  <p className="flex items-center gap-1">
                    <MapPin className="w-3 h-3" /> {trade.seller.location}
                  </p>
                </div>
              </div>

              {/* Trade Details */}
              <div className="md:col-span-2">
                <div className="flex items-center gap-2 mb-3">
                  <Badge className="bg-blue-500/20 text-blue-300 border-0">{trade.fromToken}</Badge>
                  <TrendingUp className="w-4 h-4 text-slate-500" />
                  <Badge className="bg-emerald-500/20 text-emerald-300 border-0">{trade.toToken}</Badge>
                </div>
                <p className="text-white font-semibold mb-2">
                  {trade.fromAmount} {trade.fromToken} → {(parseFloat(trade.fromAmount) * parseFloat(trade.exchangeRate)).toFixed(2)} {trade.toToken}
                </p>
                <p className="text-xs text-slate-400 mb-3">Rate: 1 {trade.fromToken} = {trade.exchangeRate} {trade.toToken}</p>
                <div className="flex gap-1 flex-wrap">
                  {trade.paymentMethods.map((method) => (
                    <Badge key={method} variant="outline" className="border-slate-600 text-xs text-slate-300">
                      {method}
                    </Badge>
                  ))}
                </div>
              </div>

              {/* Amounts & Limits */}
              <div className="md:col-span-1">
                <div className="space-y-2 text-sm">
                  <div>
                    <p className="text-slate-400">Min Amount</p>
                    <p className="text-white font-semibold">{trade.minAmount} {trade.fromToken}</p>
                  </div>
                  <div>
                    <p className="text-slate-400">Max Amount</p>
                    <p className="text-white font-semibold">{trade.maxAmount} {trade.fromToken}</p>
                  </div>
                  <div>
                    <p className="text-slate-400">Time Limit</p>
                    <p className="text-white font-semibold">{trade.timeLimit}</p>
                  </div>
                </div>
              </div>

              {/* Actions */}
              <div className="md:col-span-1 flex items-center justify-between md:flex-col gap-3">
                <Button
                  onClick={(e) => {
                    e.stopPropagation()
                    onSelectTrade?.(trade)
                  }}
                  className="flex-1 md:flex-none bg-emerald-600 hover:bg-emerald-700 text-white"
                >
                  Trade
                </Button>
                <div className="flex items-center gap-2 text-slate-400">
                  <button className="hover:text-red-400 transition-colors">
                    <Heart className="w-5 h-5" />
                  </button>
                  <span className="text-xs">{trade.likes}</span>
                </div>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  )
}
