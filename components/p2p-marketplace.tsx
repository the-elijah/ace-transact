'use client'

import { useState } from 'react'
import {
  Heart,
  MapPin,
  Award,
  ArrowLeftRight,
  Clock,
  Coins,
} from 'lucide-react'
import { AceCard, BadgeIcon, PillButton, Tag } from '@/components/ace-ui'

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
      avatar: '💰',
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
      avatar: '🛡️',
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
      avatar: '⚡',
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

const FROM_TOKENS = ['ETH', 'USDT', 'USDC', 'DAI']
const TO_TOKENS = ['USDT', 'ETH', 'USDC', 'DAI']
const RATINGS = ['Any', '4.0+', '4.5+', '4.8+']
const METHODS = ['All', 'Bank Transfer', 'PayPal', 'Wire']

interface P2PMarketplaceProps {
  onSelectTrade?: (trade: P2PTrade) => void
}

function FilterSelect({
  label,
  value,
  options,
  onChange,
}: {
  label: string
  value: string
  options: string[]
  onChange: (v: string) => void
}) {
  return (
    <label className="block">
      <span className="mb-2 block text-xs font-semibold uppercase tracking-wide text-[#7a675c]">
        {label}
      </span>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="h-11 w-full appearance-none rounded-full border-0 bg-[#faf2ea] px-4 text-sm font-semibold text-[#1c1310] outline-none focus:ring-2 focus:ring-[#8c6f58]/40"
      >
        {options.map((option) => (
          <option key={option}>{option}</option>
        ))}
      </select>
    </label>
  )
}

export function P2PMarketplace({ onSelectTrade }: P2PMarketplaceProps) {
  const [fromFilter, setFromFilter] = useState('ETH')
  const [toFilter, setToFilter] = useState('USDT')
  const [ratingFilter, setRatingFilter] = useState('Any')
  const [methodFilter, setMethodFilter] = useState('All')

  return (
    <div className="space-y-6">
      {/* Filters */}
      <AceCard className="p-6">
        <h2 className="text-lg font-bold text-[#1c1310]">Filter offers</h2>
        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <FilterSelect label="From token" value={fromFilter} options={FROM_TOKENS} onChange={setFromFilter} />
          <FilterSelect label="To token" value={toFilter} options={TO_TOKENS} onChange={setToFilter} />
          <FilterSelect label="Min rating" value={ratingFilter} options={RATINGS} onChange={setRatingFilter} />
          <FilterSelect label="Payment method" value={methodFilter} options={METHODS} onChange={setMethodFilter} />
        </div>
      </AceCard>

      {/* Offers — oversized white cards with the corner badge, per the references */}
      <div className="space-y-5">
        {MOCK_TRADES.map((trade) => {
          const total = (Number(trade.fromAmount) * Number(trade.exchangeRate)).toFixed(2)
          return (
            <AceCard
              key={trade.id}
              badge={<BadgeIcon icon={<span className="text-lg">{trade.seller.avatar}</span>} />}
              className="p-6"
            >
              <div className="grid gap-6 lg:grid-cols-[1.2fr_1fr_auto]">
                {/* Pair + rate */}
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-full bg-[#f3e7dc] px-3 py-1 text-xs font-bold text-[#4a3a32]">
                      {trade.fromToken}
                    </span>
                    <ArrowLeftRight className="h-4 w-4 text-[#b3a397]" />
                    <span className="rounded-full bg-[#f3e7dc] px-3 py-1 text-xs font-bold text-[#4a3a32]">
                      {trade.toToken}
                    </span>
                  </div>
                  <h3 className="mt-3 text-[1.35rem] font-bold leading-tight text-[#1c1310]">
                    {trade.fromAmount} {trade.fromToken}
                    <span className="text-[#7a675c]"> → </span>
                    {total} {trade.toToken}
                  </h3>
                  <p className="mt-1 text-sm text-[#7a675c]">
                    Rate: 1 {trade.fromToken} = {trade.exchangeRate} {trade.toToken}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {trade.paymentMethods.map((method) => (
                      <Tag key={method}>{method}</Tag>
                    ))}
                  </div>
                </div>

                {/* Seller + limits */}
                <div className="space-y-3">
                  <div className="flex items-center gap-3 rounded-3xl bg-[#faf2ea] p-3">
                    <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#d2b48c] text-base">
                      {trade.seller.avatar}
                    </span>
                    <div className="min-w-0">
                      <p className="truncate text-sm font-semibold text-[#1c1310]">
                        {trade.seller.name}
                      </p>
                      <div className="flex items-center gap-2 text-xs text-[#7a675c]">
                        <span className="flex items-center gap-1">
                          <Award className="h-3 w-3 text-[#b8811f]" />
                          {trade.seller.rating}
                        </span>
                        <span className="flex items-center gap-1">
                          <MapPin className="h-3 w-3" />
                          {trade.seller.location}
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="grid grid-cols-3 gap-2 text-center">
                    <div className="rounded-2xl bg-[#faf2ea] p-2">
                      <p className="text-[0.65rem] font-semibold uppercase text-[#7a675c]">Min</p>
                      <p className="mt-0.5 flex items-center justify-center gap-1 text-xs font-bold text-[#1c1310]">
                        <Coins className="h-3 w-3" />
                        {trade.minAmount}
                      </p>
                    </div>
                    <div className="rounded-2xl bg-[#faf2ea] p-2">
                      <p className="text-[0.65rem] font-semibold uppercase text-[#7a675c]">Max</p>
                      <p className="mt-0.5 flex items-center justify-center gap-1 text-xs font-bold text-[#1c1310]">
                        <Coins className="h-3 w-3" />
                        {trade.maxAmount}
                      </p>
                    </div>
                    <div className="rounded-2xl bg-[#faf2ea] p-2">
                      <p className="text-[0.65rem] font-semibold uppercase text-[#7a675c]">Limit</p>
                      <p className="mt-0.5 flex items-center justify-center gap-1 text-xs font-bold text-[#1c1310]">
                        <Clock className="h-3 w-3" />
                        {trade.timeLimit}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Action */}
                <div className="flex flex-row items-center justify-between gap-3 lg:flex-col lg:items-end">
                  <PillButton onClick={() => onSelectTrade?.(trade)}>Trade now</PillButton>
                  <button
                    type="button"
                    className="flex items-center gap-1.5 text-sm text-[#7a675c] transition hover:text-[#b3452f]"
                    aria-label="Save offer"
                  >
                    <Heart className="h-4 w-4" />
                    <span className="text-xs font-semibold">{trade.likes}</span>
                  </button>
                </div>
              </div>
            </AceCard>
          )
        })}
      </div>
    </div>
  )
}
