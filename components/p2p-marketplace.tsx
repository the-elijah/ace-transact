'use client'

import { useState } from 'react'
import { ArrowLeftRight, Award, Clock, Coins, Heart, MapPin, Star } from 'lucide-react'
import {
  AceCard,
  BadgeIcon,
  Field,
  PillButton,
  Tag,
} from '@/components/ace-ui'

export interface P2PTrade {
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

function Stars({ rating }: { rating: number }) {
  const filled = Math.round(rating)
  return (
    <span className="flex items-center gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          className={`h-3.5 w-3.5 ${i < filled ? 'fill-[#d2b48c] text-[#d2b48c]' : 'text-[#e6d6c4]'}`}
        />
      ))}
    </span>
  )
}

export function P2PMarketplace({ onSelectTrade }: P2PMarketplaceProps) {
  const [fromFilter, setFromFilter] = useState('ETH')
  const [toFilter, setToFilter] = useState('USDT')
  const [ratingFilter, setRatingFilter] = useState('Any')
  const [methodFilter, setMethodFilter] = useState('All')

  return (
    <div className="space-y-5">
      {/* Filter bar */}
      <AceCard className="p-6">
        <h2 className="ace-section-title">Filter offers</h2>
        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <Field label="From token">
            <select className="ace-field" value={fromFilter} onChange={(e) => setFromFilter(e.target.value)}>
              {FROM_TOKENS.map((token) => (
                <option key={token}>{token}</option>
              ))}
            </select>
          </Field>
          <Field label="To token">
            <select className="ace-field" value={toFilter} onChange={(e) => setToFilter(e.target.value)}>
              {TO_TOKENS.map((token) => (
                <option key={token}>{token}</option>
              ))}
            </select>
          </Field>
          <Field label="Min rating">
            <select className="ace-field" value={ratingFilter} onChange={(e) => setRatingFilter(e.target.value)}>
              {RATINGS.map((rating) => (
                <option key={rating}>{rating}</option>
              ))}
            </select>
          </Field>
          <Field label="Payment method">
            <select className="ace-field" value={methodFilter} onChange={(e) => setMethodFilter(e.target.value)}>
              {METHODS.map((method) => (
                <option key={method}>{method}</option>
              ))}
            </select>
          </Field>
        </div>
      </AceCard>

      {/* Offers — the reference's oversized white cards with a corner badge. */}
      <div className="space-y-6">
        {MOCK_TRADES.map((trade) => {
          const total = (Number(trade.fromAmount) * Number(trade.exchangeRate)).toFixed(2)
          return (
            <AceCard
              key={trade.id}
              badge={<BadgeIcon icon={<span className="text-lg">{trade.seller.avatar}</span>} />}
              className="p-6"
            >
              <div className="grid gap-6 lg:grid-cols-[1.15fr_1fr_auto]">
                {/* Pair, amount and rate */}
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <Tag tone="tan">{trade.fromToken}</Tag>
                    <ArrowLeftRight className="h-4 w-4 text-[#b3a397]" />
                    <Tag tone="tan">{trade.toToken}</Tag>
                  </div>

                  <h3 className="mt-4 text-[1.45rem] font-bold leading-tight text-[#1c1310]">
                    {trade.fromAmount} {trade.fromToken}
                    <span className="text-[#b3a397]"> → </span>
                    {total} {trade.toToken}
                  </h3>

                  <div className="mt-3 flex items-center gap-3">
                    <Stars rating={trade.seller.rating} />
                    <span className="ace-tag-strong">{trade.seller.rating.toFixed(1)}</span>
                  </div>

                  <p className="mt-3 text-sm text-[#7a675c]">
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
                  <div className="flex items-center gap-3 rounded-[22px] bg-[#faf2ea] p-3">
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-[#d2b48c] text-base">
                      {trade.seller.avatar}
                    </span>
                    <div className="min-w-0">
                      <p className="truncate text-sm font-semibold text-[#1c1310]">{trade.seller.name}</p>
                      <div className="flex items-center gap-2 text-xs text-[#7a675c]">
                        <span className="flex items-center gap-1">
                          <Award className="h-3 w-3 text-[#9a6c14]" />
                          {trade.seller.completedTrades} trades
                        </span>
                        <span className="flex items-center gap-1">
                          <MapPin className="h-3 w-3" />
                          {trade.seller.location}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-2 text-center">
                    <div className="rounded-[18px] bg-[#faf2ea] px-2 py-3">
                      <p className="ace-label">Min</p>
                      <p className="mt-1 flex items-center justify-center gap-1 text-xs font-bold text-[#1c1310]">
                        <Coins className="h-3 w-3" />
                        {trade.minAmount}
                      </p>
                    </div>
                    <div className="rounded-[18px] bg-[#faf2ea] px-2 py-3">
                      <p className="ace-label">Max</p>
                      <p className="mt-1 flex items-center justify-center gap-1 text-xs font-bold text-[#1c1310]">
                        <Coins className="h-3 w-3" />
                        {trade.maxAmount}
                      </p>
                    </div>
                    <div className="rounded-[18px] bg-[#faf2ea] px-2 py-3">
                      <p className="ace-label">Limit</p>
                      <p className="mt-1 flex items-center justify-center gap-1 text-xs font-bold text-[#1c1310]">
                        <Clock className="h-3 w-3" />
                        {trade.timeLimit}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Actions */}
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
