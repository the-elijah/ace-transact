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
    <Card className="bg-slate-800 border-slate-700 p-6 mb-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-lg font-semibold text-white">Swap Tokens</h2>
        <Zap className="w-5 h-5 text-amber-400" />
      </div>

      {/* From Section */}
      <div className="bg-slate-900 rounded-lg p-4 mb-3 border border-slate-700">
        <p className="text-xs text-slate-400 mb-3">From</p>
        <div className="flex gap-3">
          <div className="flex-1">
            <Input
              type="number"
              placeholder="0.00"
              value={fromAmount}
              onChange={(e) => handleFromAmountChange(e.target.value)}
              className="bg-slate-800 border-slate-600 text-white placeholder-slate-500 text-lg h-12 font-semibold"
            />
            <p className="text-xs text-slate-500 mt-2">≈ ${(parseFloat(fromAmount || '0') * 2543.21).toFixed(2)} USD</p>
          </div>
          <div className="relative">
            <button
              onClick={() => setShowFromDropdown(!showFromDropdown)}
              className="flex items-center gap-2 bg-slate-700 hover:bg-slate-600 transition-colors rounded-lg px-3 py-2 h-12 font-semibold text-white"
            >
              {fromToken.symbol}
              <ChevronDown className="w-4 h-4" />
            </button>
            {showFromDropdown && (
              <div className="absolute right-0 top-full mt-2 w-48 bg-slate-700 rounded-lg border border-slate-600 shadow-lg z-10">
                {AVAILABLE_TOKENS.map((token) => (
                  <button
                    key={token.symbol}
                    onClick={() => {
                      setFromToken(token)
                      setShowFromDropdown(false)
                    }}
                    className="w-full text-left px-4 py-3 hover:bg-slate-600 transition-colors text-white flex items-center justify-between"
                  >
                    <span className="font-semibold">{token.symbol}</span>
                    <span className="text-xs text-slate-400">{token.balance}</span>
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
        <p className="text-xs text-slate-500 mt-3">Balance: {fromToken.balance}</p>
      </div>

      {/* Swap Button */}
      <div className="flex justify-center mb-3">
        <button
          onClick={handleSwap}
          className="bg-slate-700 hover:bg-slate-600 transition-colors rounded-lg p-2 text-slate-300 hover:text-white"
        >
          <ArrowDownUp className="w-5 h-5" />
        </button>
      </div>

      {/* To Section */}
      <div className="bg-slate-900 rounded-lg p-4 mb-6 border border-slate-700">
        <p className="text-xs text-slate-400 mb-3">To</p>
        <div className="flex gap-3">
          <div className="flex-1">
            <div className="bg-slate-800 rounded-lg px-4 py-3 text-2xl font-semibold text-white h-12 flex items-center">
              {toAmount || '0.00'}
            </div>
            <p className="text-xs text-slate-500 mt-2">≈ ${(parseFloat(toAmount || '0')).toFixed(2)} USD</p>
          </div>
          <div className="relative">
            <button
              onClick={() => setShowToDropdown(!showToDropdown)}
              className="flex items-center gap-2 bg-slate-700 hover:bg-slate-600 transition-colors rounded-lg px-3 py-2 h-12 font-semibold text-white"
            >
              {toToken.symbol}
              <ChevronDown className="w-4 h-4" />
            </button>
            {showToDropdown && (
              <div className="absolute right-0 top-full mt-2 w-48 bg-slate-700 rounded-lg border border-slate-600 shadow-lg z-10">
                {AVAILABLE_TOKENS.map((token) => (
                  <button
                    key={token.symbol}
                    onClick={() => {
                      setToToken(token)
                      setShowToDropdown(false)
                    }}
                    className="w-full text-left px-4 py-3 hover:bg-slate-600 transition-colors text-white flex items-center justify-between"
                  >
                    <span className="font-semibold">{token.symbol}</span>
                    <span className="text-xs text-slate-400">{token.balance}</span>
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
        <p className="text-xs text-slate-500 mt-3">Balance: {toToken.balance}</p>
      </div>

      {/* Price Impact & Fee Info */}
      <div className="bg-slate-900 rounded-lg p-4 mb-6 border border-slate-700">
        <div className="flex justify-between text-sm mb-3">
          <span className="text-slate-400">Price Impact</span>
          <span className="text-amber-400">0.05%</span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-slate-400">Trading Fee (0.5%)</span>
          <span className="text-white">{(parseFloat(fromAmount || '0') * 0.005).toFixed(6)} {fromToken.symbol}</span>
        </div>
      </div>

      <Button className="w-full bg-emerald-600 hover:bg-emerald-700 text-white h-12 font-semibold text-base">
        Swap {fromToken.symbol} for {toToken.symbol}
      </Button>
    </Card>
  )
}
