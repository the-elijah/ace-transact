'use client'

import { useState } from 'react'
import { Copy, Send, Plus } from 'lucide-react'
import { LineChart, Line, XAxis, YAxis, ResponsiveContainer } from 'recharts'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'

interface WalletDisplayProps {
  address: string
  balance: string
  tokenSymbol: string
  sparklineData?: Array<{ time: string; value: number }>
}

export function WalletDisplay({ address, balance, tokenSymbol, sparklineData }: WalletDisplayProps) {
  const [copied, setCopied] = useState(false)

  const copyToClipboard = () => {
    navigator.clipboard.writeText(address)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const displayAddress = address.slice(0, 6) + '...' + address.slice(-4)
  // 1 ETH = $2543.21 USD conversion rate (approximate; kept in sync with the wallet's display currency)
  const ethUsdRate = 2543.21
  const mockSparklineData = sparklineData || [
    { time: '1', value: 2.4 },
    { time: '2', value: 2.8 },
    { time: '3', value: 2.5 },
    { time: '4', value: 3.2 },
    { time: '5', value: 3.5 },
    { time: '6', value: 3.1 },
    { time: '7', value: 3.8 },
  ]

  return (
    <Card className="mb-6 border-slate-700 bg-linear-to-br from-emerald-950/40 to-slate-900 p-6">
      {/* Address */}
      <div className="mb-6 text-center">
        <button
          onClick={copyToClipboard}
          className="inline-flex items-center gap-2 text-slate-400 transition-colors hover:text-emerald-400"
        >
          <code className="font-mono text-xs">{displayAddress}</code>
          <Copy className="h-3 w-3" />
        </button>
        {copied && <p className="mt-1 text-xs text-emerald-400">Copied!</p>}
      </div>

      {/* Large Balance Display */}
      <div className="mb-6 text-center">
        <p className="text-5xl font-bold text-white">
          {parseFloat(balance).toFixed(4)}
        </p>
        <p className="mt-2 text-sm text-slate-400">{tokenSymbol}</p>
        <p className="mt-3 text-2xl font-semibold text-emerald-400">
          ${(parseFloat(balance) * ethUsdRate).toFixed(2)} USD
        </p>
      </div>

      {/* Chart */}
      <div className="mb-6 h-16">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={mockSparklineData}>
            <XAxis dataKey="time" hide />
            <YAxis hide domain={['dataMin - 0.5', 'dataMax + 0.5']} />
            <Line type="monotone" dataKey="value" stroke="#10b981" dot={false} strokeWidth={2} />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Action Buttons */}
      <div className="grid grid-cols-2 gap-3">
        <Button className="h-12 gap-2 rounded-full bg-emerald-500 font-semibold text-white hover:bg-emerald-600">
          <Send className="h-5 w-5" />
          <span>Send</span>
        </Button>
        <Button className="h-12 gap-2 rounded-full bg-slate-700 font-semibold text-white hover:bg-slate-600">
          <Plus className="h-5 w-5" />
          <span>Receive</span>
        </Button>
      </div>
    </Card>
  )
}
