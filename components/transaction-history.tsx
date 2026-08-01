'use client'

import { ArrowDownLeft, ArrowUpRight, Zap, TrendingUp, ExternalLink } from 'lucide-react'
import { Card } from '@/components/ui/card'

interface Transaction {
  id: string
  type: 'send' | 'receive' | 'swap' | 'trade'
  from: string
  to: string
  amount: string
  token: string
  status: 'completed' | 'pending' | 'failed'
  timestamp: Date
  hash?: string
}

const MOCK_TRANSACTIONS: Transaction[] = [
  {
    id: '1',
    type: 'swap',
    from: 'ETH',
    to: 'USDT',
    amount: '2.543',
    token: 'ETH',
    status: 'completed',
    timestamp: new Date(Date.now() - 3600000),
    hash: '0x1234...5678',
  },
  {
    id: '2',
    type: 'send',
    from: 'You',
    to: '0xabcd...ef01',
    amount: '0.5',
    token: 'ETH',
    status: 'completed',
    timestamp: new Date(Date.now() - 7200000),
    hash: '0x9876...5432',
  },
  {
    id: '3',
    type: 'receive',
    from: '0x2468...1357',
    to: 'You',
    amount: '1.2',
    token: 'ETH',
    status: 'completed',
    timestamp: new Date(Date.now() - 86400000),
    hash: '0xfedc...ba98',
  },
  {
    id: '4',
    type: 'trade',
    from: 'USDC',
    to: 'ETH',
    amount: '5234.82',
    token: 'USDC',
    status: 'completed',
    timestamp: new Date(Date.now() - 172800000),
  },
]

function getTransactionIcon(type: Transaction['type'], status: Transaction['status']) {
  if (status === 'pending') return <div className="w-8 h-8 rounded-full border-2 border-amber-400 border-t-transparent animate-spin" />
  if (status === 'failed') return <div className="w-8 h-8 rounded-full bg-red-500/20 flex items-center justify-center"><span className="text-red-400">✕</span></div>

  switch (type) {
    case 'send':
      return <div className="w-8 h-8 rounded-full bg-red-500/20 flex items-center justify-center"><ArrowUpRight className="w-4 h-4 text-red-400" /></div>
    case 'receive':
      return <div className="w-8 h-8 rounded-full bg-emerald-500/20 flex items-center justify-center"><ArrowDownLeft className="w-4 h-4 text-emerald-400" /></div>
    case 'swap':
      return <div className="w-8 h-8 rounded-full bg-blue-500/20 flex items-center justify-center"><Zap className="w-4 h-4 text-blue-400" /></div>
    case 'trade':
      return <div className="w-8 h-8 rounded-full bg-purple-500/20 flex items-center justify-center"><TrendingUp className="w-4 h-4 text-purple-400" /></div>
  }
}

function getTransactionLabel(tx: Transaction) {
  switch (tx.type) {
    case 'send':
      return `Sent ${tx.amount} ${tx.token}`
    case 'receive':
      return `Received ${tx.amount} ${tx.token}`
    case 'swap':
      return `Swapped ${tx.from} to ${tx.to}`
    case 'trade':
      return `P2P Trade: ${tx.from} to ${tx.to}`
  }
}

function formatTime(date: Date) {
  const now = new Date()
  const diff = now.getTime() - date.getTime()
  const minutes = Math.floor(diff / 60000)
  const hours = Math.floor(diff / 3600000)
  const days = Math.floor(diff / 86400000)

  if (minutes < 60) return `${minutes}m ago`
  if (hours < 24) return `${hours}h ago`
  return `${days}d ago`
}

export function TransactionHistory() {
  return (
    <Card className="bg-slate-800 border-slate-700 p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-lg font-semibold text-white">Transaction History</h2>
        <a href="#" className="text-sm text-blue-400 hover:text-blue-300 flex items-center gap-1">
          View All
          <ExternalLink className="w-3 h-3" />
        </a>
      </div>

      <div className="space-y-3">
        {MOCK_TRANSACTIONS.map((tx) => (
          <div key={tx.id} className="flex items-center justify-between p-3 bg-slate-900 rounded-lg border border-slate-700 hover:border-slate-600 transition-colors cursor-pointer group">
            <div className="flex items-center gap-3 flex-1">
              {getTransactionIcon(tx.type, tx.status)}
              <div className="flex-1">
                <p className="text-sm font-semibold text-white">{getTransactionLabel(tx)}</p>
                <p className="text-xs text-slate-500">{formatTime(tx.timestamp)}</p>
              </div>
            </div>
            <div className="text-right">
              <p className={`text-sm font-semibold ${
                tx.type === 'send' ? 'text-red-400' : tx.type === 'receive' ? 'text-emerald-400' : 'text-blue-400'
              }`}>
                {tx.type === 'send' ? '-' : tx.type === 'receive' ? '+' : ''}
                {tx.amount}
              </p>
              {tx.hash && <p className="text-xs text-slate-500">{tx.hash}</p>}
            </div>
          </div>
        ))}
      </div>
    </Card>
  )
}
