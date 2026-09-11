'use client'

import { useState } from 'react'
import {
  AlertCircle,
  CheckCircle2,
  Clock,
  Lock,
  Star,
  Smile,
  ArrowUpRight,
  ArrowLeftRight,
  Coins,
  ShieldCheck,
} from 'lucide-react'
import { WalletDisplay } from '@/components/wallet-display'
import { DexSwapper } from '@/components/dex-swapper'
import { TransactionHistory } from '@/components/transaction-history'
import {
  AceCard,
  BadgeIcon,
  Chip,
  ListRow,
  PageHeader,
  PillButton,
  SearchPill,
  StatCard,
  Tag,
} from '@/components/ace-ui'

type KYCStatus = 'none' | 'pending' | 'approved' | 'rejected'

const ASSETS = [
  { symbol: 'ETH', name: 'Ethereum', amount: '2.5432', value: '$6,447.32', change: '+3.93%' },
  { symbol: 'USDT', name: 'Tether', amount: '1,250.00', value: '$1,250.00', change: '+0.01%' },
  { symbol: 'WBTC', name: 'Wrapped Bitcoin', amount: '0.0412', value: '$2,731.60', change: '-1.24%' },
]

export default function DashboardClient() {
  const [kycStatus, setKycStatus] = useState<KYCStatus>('pending')
  const [qty, setQty] = useState(2)

  const mockWallet = {
    address: '0x742d35Cc6634C0532925a3b844Bc9e7595f42e1b',
    balance: '2.5432',
    tokenSymbol: 'ETH',
  }

  const getKYCBanner = () => {
    switch (kycStatus) {
      case 'none':
        return (
          <AceCard className="mb-6 p-5">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-start gap-3">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#f3e7dc]">
                  <AlertCircle className="h-5 w-5 text-[#8c6f58]" />
                </span>
                <div>
                  <p className="font-semibold text-[#1c1310]">KYC verification required</p>
                  <p className="mt-1 text-sm text-[#7a675c]">
                    Complete your identity verification to unlock P2P trading features.
                  </p>
                </div>
              </div>
              <PillButton onClick={() => setKycStatus('pending')}>Verify now</PillButton>
            </div>
          </AceCard>
        )
      case 'pending':
        return (
          <AceCard className="mb-6 p-5">
            <div className="flex items-start gap-3">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#f3e7dc]">
                <Clock className="h-5 w-5 animate-spin text-[#8c6f58]" />
              </span>
              <div className="flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <p className="font-semibold text-[#1c1310]">Verification in progress</p>
                  <Tag>Pending</Tag>
                </div>
                <p className="mt-1 text-sm text-[#7a675c]">
                  Your identity verification is being reviewed. This typically takes 1–2 hours.
                </p>
              </div>
            </div>
          </AceCard>
        )
      case 'approved':
        return (
          <AceCard className="mb-6 p-5">
            <div className="flex items-start gap-3">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#e8f1ea]">
                <CheckCircle2 className="h-5 w-5 text-[#3f7a55]" />
              </span>
              <div>
                <p className="font-semibold text-[#1c1310]">KYC verified</p>
                <p className="mt-1 text-sm text-[#7a675c]">
                  Your identity has been verified. You can now use all trading features.
                </p>
              </div>
            </div>
          </AceCard>
        )
      case 'rejected':
        return (
          <AceCard className="mb-6 p-5">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-start gap-3">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#f7e6e2]">
                  <Lock className="h-5 w-5 text-[#b3452f]" />
                </span>
                <div>
                  <p className="font-semibold text-[#1c1310]">Verification failed</p>
                  <p className="mt-1 text-sm text-[#7a675c]">
                    Your verification was rejected. Please contact support or try again.
                  </p>
                </div>
              </div>
              <PillButton onClick={() => setKycStatus('none')}>Try again</PillButton>
            </div>
          </AceCard>
        )
    }
  }

  return (
    <main className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
      <PageHeader
        eyebrow="Welcome back"
        title="Portfolio"
        subtitle="Track your balances, swap tokens and manage your peer-to-peer trades."
        action={
          <div className="flex gap-2">
            <PillButton onClick={() => setKycStatus('approved')}>
              <ArrowUpRight className="h-4 w-4" /> Deposit
            </PillButton>
            <button
              type="button"
              onClick={() => setKycStatus('none')}
              className="ace-glass ace-on-dark flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition hover:brightness-110"
            >
              <ArrowLeftRight className="h-4 w-4" /> Withdraw
            </button>
          </div>
        }
      />

      <SearchPill className="mb-6" placeholder="Search assets, trades or addresses" />

      {getKYCBanner()}

      {/* Overview stats */}
      <div className="mb-6 grid grid-cols-2 gap-4 lg:grid-cols-4">
        <StatCard label="Total balance" value="$6,447.32" hint="+3.93% today" tone="accent" />
        <StatCard label="24h change" value="+$243.21" hint="Since yesterday" tone="positive" />
        <StatCard label="Assets" value="4 tokens" hint="3 chains connected" />
        <StatCard label="P2P rating" value="4.7 / 5.0" hint="128 completed trades" />
      </div>

      <div className="grid gap-6 lg:grid-cols-[1.35fr_1fr]">
        <div className="space-y-6">
          {/* Hero position card — mirrors the reference product detail sheet. */}
          <AceCard className="p-6" badge={<BadgeIcon icon={<Smile className="h-5 w-5" />} />}>
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-[#7a675c]">
                  Primary position
                </p>
                <h2 className="mt-1 text-[1.6rem] font-bold leading-tight text-[#1c1310]">
                  Ethereum
                </h2>
              </div>
            </div>

            <div className="mt-3 flex items-center gap-2">
              {[0, 1, 2, 3, 4].map((i) => (
                <Star key={i} className="h-4 w-4 fill-[#e8b44d] text-[#e8b44d]" />
              ))}
              <span className="ml-1 rounded-full bg-[#8c6f58] px-2.5 py-0.5 text-xs font-bold text-[#fff7f0]">
                4.7
              </span>
            </div>

            <div className="mt-5 flex items-end justify-between gap-4">
              <div>
                <p className="text-sm text-[#7a675c]">Value</p>
                <p className="text-[1.75rem] font-bold leading-tight text-[#1c1310]">
                  $6,447.32
                </p>
              </div>
              <div className="flex items-center gap-2">
                <Chip aria-label="Increase quantity" onClick={() => setQty((q) => q + 1)}>
                  +
                </Chip>
                <span className="min-w-6 text-center text-lg font-bold text-[#1c1310]">{qty}</span>
                <Chip
                  aria-label="Decrease quantity"
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                >
                  −
                </Chip>
              </div>
            </div>

            <div className="mt-6 space-y-1 text-sm font-medium text-[#4a3a32]">
              <p>Keep yourself active on the go.</p>
              <p>Never lose a moment on the market.</p>
              <p>Move, swap and settle in seconds.</p>
            </div>

            <PillButton className="mt-6 w-full" onClick={() => setKycStatus('approved')}>
              Manage position
            </PillButton>
          </AceCard>

          <WalletDisplay {...mockWallet} />

          <section>
            <h2 className="ace-section-title mb-3 text-lg">Assets</h2>
            <div className="space-y-3">
              {ASSETS.map((asset) => (
                <ListRow
                  key={asset.symbol}
                  icon={<Coins className="h-5 w-5" />}
                  title={asset.name}
                  meta={`${asset.amount} ${asset.symbol}`}
                  value={
                    <span className="block">
                      {asset.value}
                      <span
                        className={`mt-0.5 block text-xs font-semibold ${
                          asset.change.startsWith('-') ? 'text-[#b3452f]' : 'text-[#3f7a55]'
                        }`}
                      >
                        {asset.change}
                      </span>
                    </span>
                  }
                />
              ))}
            </div>
          </section>

          <DexSwapper userBalance={mockWallet.balance} />
        </div>

        <div className="space-y-6">
          <AceCard className="p-6">
            <h2 className="text-lg font-bold text-[#1c1310]">Account status</h2>
            <div className="mt-4 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm text-[#7a675c]">Email verified</span>
                <CheckCircle2 className="h-5 w-5 text-[#3f7a55]" />
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-[#7a675c]">KYC status</span>
                <Tag>{kycStatus.charAt(0).toUpperCase() + kycStatus.slice(1)}</Tag>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-[#7a675c]">2FA enabled</span>
                <CheckCircle2 className="h-5 w-5 text-[#3f7a55]" />
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-[#7a675c]">Escrow protection</span>
                <ShieldCheck className="h-5 w-5 text-[#8c6f58]" />
              </div>
            </div>
          </AceCard>

          <AceCard className="p-6">
            <h2 className="text-lg font-bold text-[#1c1310]">Quick actions</h2>
            <div className="mt-4 space-y-3">
              <ListRow
                icon={<ArrowUpRight className="h-5 w-5" />}
                title="View holdings"
                meta="Full breakdown by chain"
              />
              <ListRow
                icon={<ArrowLeftRight className="h-5 w-5" />}
                title="P2P marketplace"
                meta="1,247 active traders"
              />
              <ListRow
                icon={<ShieldCheck className="h-5 w-5" />}
                title="Security settings"
                meta="2FA, sessions, devices"
              />
            </div>
          </AceCard>

          <TransactionHistory />
        </div>
      </div>
    </main>
  )
}
