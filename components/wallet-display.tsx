'use client'

import { useState } from 'react'
import { Copy, RefreshCw, Wallet, Send, Plus } from 'lucide-react'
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
    <Card className="bg-gradient-to-br from-slate-800 to-slate-900 border-slate-700 p-6 mb-6">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-2">
          <div className="bg-emerald-500 bg-opacity-20 rounded-lg p-3">
            <Wallet className="w-6 h-6 text-emerald-400" />
          </div>
          <div>
            <p className="text-sm text-slate-400">Primary Wallet</p>
            <button
              onClick={copyToClipboard}
              className="flex items-center gap-2 text-slate-300 hover:text-white transition-colors"
            >
              <code className="font-mono text-sm">{displayAddress}</code>
              <Copy className="w-4 h-4" />
            </button>
            {copied && <p className="text-xs text-emerald-400">Copied!</p>}
          </div>
        </div>
        <Button variant="ghost" size="sm" className="text-slate-400 hover:text-white">
          <RefreshCw className="w-4 h-4" />
        </Button>
      </div>

      <div className="grid grid-cols-2 gap-4 mb-6">
        <div>
          <p className="text-xs text-slate-400 mb-1">Balance</p>
          <p className="text-2xl font-bold text-white">
            {parseFloat(balance).toFixed(4)} <span className="text-lg text-slate-400">{tokenSymbol}</span>
          </p>
        </div>
        <div>
          <p className="text-xs text-slate-400 mb-1">Estimated USD Value</p>
          <p className="text-2xl font-bold text-emerald-400">${(parseFloat(balance) * 2543.21).toFixed(2)}</p>
        </div>
      </div>

      <div className="h-12 mb-6">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={mockSparklineData}>
            <XAxis dataKey="time" hide />
            <YAxis hide domain="dataMin-5" />
            <Line type="monotone" dataKey="value" stroke="#34d399" dot={false} strokeWidth={2} />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <div className="flex gap-3">
        <Button className="flex-1 bg-emerald-600 hover:bg-emerald-700 text-white gap-2">
          <Send className="w-4 h-4" />
          Send
        </Button>
        <Button variant="outline" className="flex-1 border-slate-600 text-slate-300 hover:bg-slate-700 gap-2">
          <Plus className="w-4 h-4" />
          Receive
        </Button>
      </div>
    </Card>
  )
}
