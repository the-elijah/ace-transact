'use client'

import { useState } from 'react'
import { ArrowDownUp, ChevronDown, Zap } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Input } from '@/components/ui/input'

const AVAILABLE_TOKENS = [
  { symbol: 'ETH', name: 'Ethereum', balance: '2.5432' },
  { symbol: 'USDT', name: 'Tether', balance: '5234.82' },
  { symbol: 'USDC', name: 'USD Coin', balance: '3821.45' },
  { symbol: 'DAI', name: 'Dai', balance: '1523.10' },
]

interface DexSwapperProps {
  userBalance?: string
}

export function DexSwapper({ userBalance = '2.5432' }: DexSwapperProps) {
  const [fromToken, setFromToken] = useState(AVAILABLE_TOKENS[0])
  const [toToken, setToToken] = useState(AVAILABLE_TOKENS[1])
  const [fromAmount, setFromAmount] = useState('')
  const [toAmount, setToAmount] = useState('')
  const [showFromDropdown, setShowFromDropdown] = useState(false)
  const [showToDropdown, setShowToDropdown] = useState(false)

  const handleSwap = () => {
    setFromToken(toToken)
    setToToken(fromToken)
    setFromAmount(toAmount)
    setToAmount(fromAmount)
  }

  const handleFromAmountChange = (value: string) => {
    setFromAmount(value)
    // Mock exchange rate calculation
    const rate = 2543.21
    setToAmount((parseFloat(value) * rate).toFixed(6))
  }

  return (
    <Card className="mb-6 border-slate-700 bg-slate-800 p-6">
      <h2 className="mb-6 text-xl font-bold text-white">Swap Tokens</h2>

      {/* From Section */}
      <div className="mb-4 rounded-2xl border border-slate-700 bg-slate-900 p-4">
        <p className="mb-3 text-xs text-slate-400">You send</p>
        <Input
          type="number"
          placeholder="0.00"
          value={fromAmount}
          onChange={(e) => handleFromAmountChange(e.target.value)}
          className="mb-3 h-14 border-slate-600 bg-slate-800 text-2xl font-bold text-white placeholder-slate-500"
        />
        <div className="flex items-center justify-between">
          <p className="text-xs text-slate-400">Balance: {fromToken.balance}</p>
          <div className="relative">
            <button
              onClick={() => setShowFromDropdown(!showFromDropdown)}
              className="flex items-center gap-2 rounded-full bg-slate-700 px-3 py-1 text-xs font-semibold text-white hover:bg-slate-600"
            >
              {fromToken.symbol}
              <ChevronDown className="h-3 w-3" />
            </button>
            {showFromDropdown && (
              <div className="absolute right-0 top-full z-10 mt-2 w-40 rounded-xl border border-slate-600 bg-slate-700 shadow-lg">
                {AVAILABLE_TOKENS.map((token) => (
                  <button
                    key={token.symbol}
                    onClick={() => {
                      setFromToken(token)
                      setShowFromDropdown(false)
                    }}
                    className="w-full px-4 py-2 text-left text-sm hover:bg-slate-600 transition-colors text-white flex items-center justify-between"
                  >
                    <span className="font-semibold">{token.symbol}</span>
                    <span className="text-xs text-slate-400">{token.balance}</span>
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Swap Button */}
      <div className="mb-4 flex justify-center">
        <button
          onClick={handleSwap}
          className="rounded-full bg-emerald-500 p-3 text-white transition-colors hover:bg-emerald-600"
        >
          <ArrowDownUp className="h-5 w-5" />
        </button>
      </div>

      {/* To Section */}
      <div className="mb-6 rounded-2xl border border-slate-700 bg-slate-900 p-4">
        <p className="mb-3 text-xs text-slate-400">You receive</p>
        <div className="mb-3 flex h-14 items-center rounded-lg bg-slate-800 px-4 text-2xl font-bold text-white">
          {toAmount || '0.00'}
        </div>
        <div className="flex items-center justify-between">
          <p className="text-xs text-slate-400">Balance: {toToken.balance}</p>
          <div className="relative">
            <button
              onClick={() => setShowToDropdown(!showToDropdown)}
              className="flex items-center gap-2 rounded-full bg-slate-700 px-3 py-1 text-xs font-semibold text-white hover:bg-slate-600"
            >
              {toToken.symbol}
              <ChevronDown className="h-3 w-3" />
            </button>
            {showToDropdown && (
              <div className="absolute right-0 top-full z-10 mt-2 w-40 rounded-xl border border-slate-600 bg-slate-700 shadow-lg">
                {AVAILABLE_TOKENS.map((token) => (
                  <button
                    key={token.symbol}
                    onClick={() => {
                      setToToken(token)
                      setShowToDropdown(false)
                    }}
                    className="w-full px-4 py-2 text-left text-sm hover:bg-slate-600 transition-colors text-white flex items-center justify-between"
                  >
                    <span className="font-semibold">{token.symbol}</span>
                    <span className="text-xs text-slate-400">{token.balance}</span>
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      <Button className="h-14 w-full rounded-full bg-emerald-500 text-base font-semibold text-white hover:bg-emerald-600">
        Swap
      </Button>
    </Card>
  )
}
