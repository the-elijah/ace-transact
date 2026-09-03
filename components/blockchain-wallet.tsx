'use client'

import { useState, useEffect } from 'react'
import { Copy, RefreshCw, Wallet, Send, Plus, AlertCircle } from 'lucide-react'
import { LineChart, Line, XAxis, YAxis, ResponsiveContainer } from 'recharts'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { useDefaultWalletBalances, useExchangeRates } from '@/hooks/use-blockchain'
import { TOKEN_ADDRESSES } from '@/lib/blockchain'

interface BlockchainWalletProps {
  address: string
}

export function BlockchainWallet({ address }: BlockchainWalletProps) {
  const [copied, setCopied] = useState(false)
  const [isRefreshing, setIsRefreshing] = useState(false)

  // Fetch real blockchain data
  const { balances, isLoading: balancesLoading, mutate: mutateBalances } = useDefaultWalletBalances(address, 1)
  const { rates, isLoading: ratesLoading, mutate: mutateRates } = useExchangeRates()

  const displayAddress = address.slice(0, 6) + '...' + address.slice(-4)

  // Calculate total portfolio value
  const totalValue = balances
    ?.reduce((sum, balance) => {
      const rate = rates?.find(r => r.symbol === balance.symbol)?.usdPrice
      return sum + (parseFloat(balance.balance) * (parseFloat(rate || '0')))
    }, 0)
    .toFixed(2) || '0.00'

  const primaryBalance = balances?.find(b => b.symbol === 'ETH')

  const mockSparklineData = [
    { time: '1', value: 2.4 },
    { time: '2', value: 2.8 },
    { time: '3', value: 2.5 },
    { time: '4', value: 3.2 },
    { time: '5', value: 3.5 },
    { time: '6', value: 3.1 },
    { time: '7', value: parseFloat(primaryBalance?.balance || '3.2') },
  ]

  const copyToClipboard = () => {
    navigator.clipboard.writeText(address)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const handleRefresh = async () => {
    setIsRefreshing(true)
    try {
      await Promise.all([mutateBalances(), mutateRates()])
    } finally {
      setIsRefreshing(false)
    }
  }

  if (balancesLoading || ratesLoading) {
    return (
      <Card className="bg-gradient-to-br from-slate-800 to-slate-900 border-slate-700 p-6 mb-6">
        <div className="flex items-center justify-center h-48">
          <div className="text-center">
            <div className="inline-block animate-spin w-8 h-8 border-4 border-slate-700 border-t-emerald-400 rounded-full mb-4" />
            <p className="text-slate-400">Loading wallet data...</p>
          </div>
        </div>
      </Card>
    )
  }

  return (
    <Card className="bg-gradient-to-br from-slate-800 to-slate-900 border-slate-700 p-6 mb-6">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-2">
          <div className="bg-emerald-500 bg-opacity-20 rounded-lg p-3">
            <Wallet className="w-6 h-6 text-emerald-400" />
          </div>
          <div>
            <p className="text-sm text-slate-400">Connected Wallet</p>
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
        <Button
          variant="ghost"
          size="sm"
          onClick={handleRefresh}
          disabled={isRefreshing}
          className="text-slate-400 hover:text-white"
        >
          <RefreshCw className={`w-4 h-4 ${isRefreshing ? 'animate-spin' : ''}`} />
        </Button>
      </div>

      <div className="grid grid-cols-2 gap-4 mb-6">
        <div>
          <p className="text-xs text-slate-400 mb-1">Total Balance</p>
          <p className="text-2xl font-bold text-white">
            {primaryBalance?.balance ? parseFloat(primaryBalance.balance).toFixed(4) : '0.0000'}{' '}
            <span className="text-lg text-slate-400">{primaryBalance?.symbol || 'ETH'}</span>
          </p>
        </div>
        <div>
          <p className="text-xs text-slate-400 mb-1">Total USD Value</p>
          <p className="text-2xl font-bold text-emerald-400">${totalValue}</p>
        </div>
      </div>

      {/* Token balances */}
      {balances && balances.length > 0 && (
        <div className="mb-6 p-4 bg-slate-700/30 rounded-lg border border-slate-700">
          <p className="text-xs text-slate-400 mb-3">Token Balances</p>
          <div className="space-y-2">
            {balances.map(balance => {
              const rate = rates?.find(r => r.symbol === balance.symbol)?.usdPrice
              const usdValue = parseFloat(balance.balance) * parseFloat(rate || '0')
              return (
                <div key={balance.address} className="flex items-center justify-between text-sm">
                  <span className="text-slate-300">{balance.symbol}</span>
                  <div className="text-right">
                    <p className="text-white font-semibold">{parseFloat(balance.balance).toFixed(4)}</p>
                    <p className="text-xs text-slate-400">${usdValue.toFixed(2)}</p>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      )}

      <div className="h-12 mb-6">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={mockSparklineData}>
            <XAxis dataKey="time" hide />
            <YAxis hide domain={['dataMin - 0.5', 'dataMax + 0.5']} />
            <Line type="monotone" dataKey="value" stroke="#34d399" dot={false} strokeWidth={2} />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Info */}
      <div className="mb-6 p-3 bg-blue-900/20 border border-blue-700 rounded-lg flex gap-2">
        <AlertCircle className="w-4 h-4 text-blue-400 flex-shrink-0 mt-0.5" />
        <p className="text-xs text-blue-300">Real blockchain data from Ethereum network. Updates every 60 seconds.</p>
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
