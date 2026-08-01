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
          <Card className="mb-6 border-amber-700 bg-amber-900/20 p-4 sm:p-5">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
              <div className="flex items-start gap-3">
                <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-amber-400" />
                <div>
                  <p className="font-semibold text-amber-100">KYC Verification Required</p>
                  <p className="mt-1 text-sm text-amber-200">Complete your identity verification to unlock P2P trading features.</p>
                </div>
              </div>
              <Button className="w-full bg-amber-600 text-white hover:bg-amber-700 sm:w-auto">
                Verify Now
              </Button>
            </div>
          </Card>
        )
      case 'pending':
        return (
          <Card className="mb-6 border-blue-700 bg-blue-900/20 p-4 sm:p-5">
            <div className="flex items-start gap-3">
              <Clock className="mt-0.5 h-5 w-5 shrink-0 animate-spin text-blue-400" />
              <div>
                <p className="font-semibold text-blue-100">KYC Verification In Progress</p>
                <p className="mt-1 text-sm text-blue-200">Your identity verification is being reviewed. This typically takes 1-2 hours.</p>
              </div>
            </div>
          </Card>
        )
      case 'approved':
        return (
          <Card className="mb-6 border-emerald-700 bg-emerald-900/20 p-4 sm:p-5">
            <div className="flex items-start gap-3">
              <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-400" />
              <div>
                <p className="font-semibold text-emerald-100">KYC Verified</p>
                <p className="mt-1 text-sm text-emerald-200">Your identity has been verified. You can now use all trading features.</p>
              </div>
            </div>
          </Card>
        )
      case 'rejected':
        return (
          <Card className="mb-6 border-red-700 bg-red-900/20 p-4 sm:p-5">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
              <div className="flex items-start gap-3">
                <Lock className="mt-0.5 h-5 w-5 shrink-0 text-red-400" />
                <div>
                  <p className="font-semibold text-red-100">KYC Verification Failed</p>
                  <p className="mt-1 text-sm text-red-200">Your verification was rejected. Please contact support or try again.</p>
                </div>
              </div>
              <Button className="w-full bg-red-600 text-white hover:bg-red-700 sm:w-auto">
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
      <div className="sticky top-0 z-40 border-b border-slate-800/80 bg-slate-900/50 backdrop-blur-sm md:border-b md:block">
        <div className="mx-auto max-w-7xl px-4 py-3 sm:px-6 sm:py-4 lg:px-8">
          <h1 className="text-lg font-bold text-white sm:text-2xl">Dashboard</h1>
          <p className="mt-1 hidden text-sm text-slate-400 sm:block">Welcome back! Manage your crypto portfolio and execute trades.</p>
        </div>
      </div>

      {/* Content */}
      <div className="mx-auto max-w-7xl px-3 py-4 pb-24 sm:px-6 sm:py-6 sm:pb-8 lg:px-8">
        {/* KYC Status Banner */}
        {getKYCBanner()}

        {/* Main Grid */}
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-3 lg:gap-8">
          {/* Left Column - Wallet & Swapper */}
          <div className="lg:col-span-2">
            <WalletDisplay {...mockWallet} />
            <DexSwapper userBalance={mockWallet.balance} />
          </div>

          {/* Right Column - Sidebar */}
          <div className="space-y-4 lg:space-y-6">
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
