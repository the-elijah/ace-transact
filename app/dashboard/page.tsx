'use client'

import { useState } from 'react'
import { AlertCircle, CheckCircle2, Clock, Lock } from 'lucide-react'
import { WalletDisplay } from '@/components/wallet-display'
import { DexSwapper } from '@/components/dex-swapper'
import { TransactionHistory } from '@/components/transaction-history'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'

type KYCStatus = 'none' | 'pending' | 'approved' | 'rejected'

export default function DashboardPage() {
  const [kycStatus, setKycStatus] = useState<KYCStatus>('pending')
  const mockWallet = {
    address: '0x742d35Cc6634C0532925a3b844Bc9e7595f42e1b',
    balance: '2.5432',
    tokenSymbol: 'ETH',
  }

  const getKYCBanner = () => {
    switch (kycStatus) {
      case 'none':
        return (
          <Card className="bg-amber-900/20 border-amber-700 p-4 mb-6">
            <div className="flex items-start justify-between">
              <div className="flex items-start gap-3">
                <AlertCircle className="w-5 h-5 text-amber-400 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="font-semibold text-amber-100">KYC Verification Required</p>
                  <p className="text-sm text-amber-200 mt-1">Complete your identity verification to unlock P2P trading features.</p>
                </div>
              </div>
              <Button className="bg-amber-600 hover:bg-amber-700 text-white ml-4 flex-shrink-0">
                Verify Now
              </Button>
            </div>
          </Card>
        )
      case 'pending':
        return (
          <Card className="bg-blue-900/20 border-blue-700 p-4 mb-6">
            <div className="flex items-start gap-3">
              <Clock className="w-5 h-5 text-blue-400 mt-0.5 flex-shrink-0 animate-spin" />
              <div>
                <p className="font-semibold text-blue-100">KYC Verification In Progress</p>
                <p className="text-sm text-blue-200 mt-1">Your identity verification is being reviewed. This typically takes 1-2 hours.</p>
              </div>
            </div>
          </Card>
        )
      case 'approved':
        return (
          <Card className="bg-emerald-900/20 border-emerald-700 p-4 mb-6">
            <div className="flex items-start gap-3">
              <CheckCircle2 className="w-5 h-5 text-emerald-400 mt-0.5 flex-shrink-0" />
              <div>
                <p className="font-semibold text-emerald-100">KYC Verified</p>
                <p className="text-sm text-emerald-200 mt-1">Your identity has been verified. You can now use all trading features.</p>
              </div>
            </div>
          </Card>
        )
      case 'rejected':
        return (
          <Card className="bg-red-900/20 border-red-700 p-4 mb-6">
            <div className="flex items-start justify-between">
              <div className="flex items-start gap-3">
                <Lock className="w-5 h-5 text-red-400 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="font-semibold text-red-100">KYC Verification Failed</p>
                  <p className="text-sm text-red-200 mt-1">Your verification was rejected. Please contact support or try again.</p>
                </div>
              </div>
              <Button className="bg-red-600 hover:bg-red-700 text-white ml-4 flex-shrink-0">
                Contact Support
              </Button>
            </div>
          </Card>
        )
    }
  }

  return (
    <main className="min-h-screen bg-slate-950 text-white">
      {/* Header */}
      <div className="border-b border-slate-800 bg-slate-900/50 backdrop-blur-sm sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <h1 className="text-2xl font-bold text-white">Dashboard</h1>
          <p className="text-slate-400 mt-1">Welcome back! Manage your crypto portfolio and execute trades.</p>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* KYC Status Banner */}
        {getKYCBanner()}

        {/* Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Wallet & Swapper */}
          <div className="lg:col-span-2">
            <WalletDisplay {...mockWallet} />
            <DexSwapper userBalance={mockWallet.balance} />
          </div>

          {/* Right Column - Sidebar */}
          <div className="space-y-6">
            {/* Quick Stats */}
            <Card className="bg-slate-800 border-slate-700 p-6">
              <h3 className="text-lg font-semibold text-white mb-4">Portfolio</h3>
              <div className="space-y-4">
                <div>
                  <p className="text-sm text-slate-400 mb-1">Total Balance</p>
                  <p className="text-2xl font-bold text-emerald-400">$6,447.32</p>
                </div>
                <div className="h-px bg-slate-700" />
                <div>
                  <p className="text-sm text-slate-400 mb-1">24h Change</p>
                  <p className="text-xl font-bold text-emerald-400">+$243.21 (+3.93%)</p>
                </div>
                <div>
                  <p className="text-sm text-slate-400 mb-1">Total Assets</p>
                  <p className="text-lg font-semibold text-white">4 Tokens</p>
                </div>
              </div>
            </Card>

            {/* Account Status */}
            <Card className="bg-slate-800 border-slate-700 p-6">
              <h3 className="text-lg font-semibold text-white mb-4">Account Status</h3>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-slate-400">Email Verified</span>
                  <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-slate-400">KYC Status</span>
                  <span className={`text-sm font-semibold ${
                    kycStatus === 'approved' ? 'text-emerald-400' :
                    kycStatus === 'pending' ? 'text-amber-400' :
                    'text-slate-400'
                  }`}>
                    {kycStatus.charAt(0).toUpperCase() + kycStatus.slice(1)}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-slate-400">2FA Enabled</span>
                  <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                </div>
              </div>
            </Card>

            {/* Quick Actions */}
            <Card className="bg-slate-800 border-slate-700 p-6">
              <h3 className="text-lg font-semibold text-white mb-4">Quick Actions</h3>
              <div className="space-y-2">
                <Button variant="outline" className="w-full justify-start border-slate-600 text-slate-300 hover:bg-slate-700">
                  → View Holdings
                </Button>
                <Button variant="outline" className="w-full justify-start border-slate-600 text-slate-300 hover:bg-slate-700">
                  → P2P Marketplace
                </Button>
                <Button variant="outline" className="w-full justify-start border-slate-600 text-slate-300 hover:bg-slate-700">
                  → Settings
                </Button>
              </div>
            </Card>
          </div>
        </div>

        {/* Transaction History */}
        <div className="mt-8">
          <TransactionHistory />
        </div>
      </div>
    </main>
  )
}
