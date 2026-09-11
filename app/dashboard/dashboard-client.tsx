'use client'

import { useState } from 'react'
import {
  AlertCircle,
  ArrowDownLeft,
  ArrowUpRight,
  CheckCircle2,
  Clock,
  Lock,
  Star,
  TrendingUp,
  Wallet,
  Zap,
} from 'lucide-react'
import { WalletDisplay } from '@/components/wallet-display'
import { DexSwapper } from '@/components/dex-swapper'
import { TransactionHistory } from '@/components/transaction-history'
import {
  AceCard,
  BadgeIcon,
  Chip,
  ListRow,
  Notice,
  PageHeader,
  PillButton,
  StatCard,
  Tag,
} from '@/components/ace-ui'

type KYCStatus = 'none' | 'pending' | 'approved' | 'rejected'

/** Five solid stars + the clay rating pill, per the reference detail card. */
function Stars({ count = 5 }: { count?: number }) {
  return (
    <span className="flex items-center gap-1">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          className={`h-4 w-4 ${i < count ? 'fill-[#d2b48c] text-[#d2b48c]' : 'text-[#e6d6c4]'}`}
        />
      ))}
    </span>
  )
}

export default function DashboardPage() {
  const [kycStatus, setKycStatus] = useState<KYCStatus>('pending')
  const [quantity, setQuantity] = useState(2)

  const mockWallet = {
    address: '0x742d35Cc6634C0532925a3b844Bc9e7595f42e1b',
    balance: '2.5432',
    tokenSymbol: 'ETH',
  }

  const getKYCBanner = () => {
    switch (kycStatus) {
      case 'none':
        return (
          <Notice
            tone="warn"
            icon={<AlertCircle className="h-5 w-5 text-[#b8811f]" />}
            title="KYC verification required"
            action={<PillButton className="h-11 px-6">Verify now</PillButton>}
          >
            Complete your identity verification to unlock P2P trading features.
          </Notice>
        )
      case 'pending':
        return (
          <Notice tone="info" icon={<Clock className="h-5 w-5 text-[#8c6f58]" />} title="KYC verification in progress">
            Your identity verification is being reviewed. This typically takes 1-2 hours.
          </Notice>
        )
      case 'approved':
        return (
          <Notice tone="success" icon={<CheckCircle2 className="h-5 w-5" />} title="KYC verified">
            Your identity has been verified. You can now use all trading features.
          </Notice>
        )
      case 'rejected':
        return (
          <Notice
            tone="danger"
            icon={<Lock className="h-5 w-5 text-[#b3452f]" />}
            title="KYC verification failed"
            action={<PillButton className="h-11 px-6">Contact support</PillButton>}
          >
            Your verification was rejected. Please contact support or try again.
          </Notice>
        )
    }
  }

  return (
    <div className="ace-page space-y-6">
      <PageHeader
        eyebrow="Welcome back"
        title="Portfolio"
        subtitle="Track your balances, swap tokens and review recent activity."
        search="Search assets"
      />

      {getKYCBanner()}

      {/* Hero position card — the reference's oversized product card. */}
      <AceCard badge={<BadgeIcon icon={<span className="text-lg">Ξ</span>} />} className="p-6">
        <div className="flex items-start justify-between gap-4">
          <Tag tone="tan">ETH · Spot position</Tag>
        </div>

        <div className="mt-4 flex flex-wrap items-end gap-x-4 gap-y-1">
          <h2 className="text-[1.8rem] font-bold leading-none text-[#1c1310]">Ethereum</h2>
          <span className="text-[1.5rem] font-bold leading-none text-[#6f5541]">$6,447.32</span>
        </div>

        <div className="mt-4 flex items-center gap-3">
          <Stars count={5} />
          <span className="ace-tag-strong">4.9</span>
        </div>

        <p className="mt-4 text-sm text-[#7a675c]">
          2.5432 ETH · 24h change <span className="font-semibold text-[#3f7a55]">+$243.21 (+3.93%)</span>
        </p>

        {/* Tan quantity chips + the full-width clay pill CTA. */}
        <div className="mt-6 flex items-center gap-3">
          <button type="button" className="ace-chip" onClick={() => setQuantity((q) => q + 1)} aria-label="Increase quantity">
            +
          </button>
          <span className="min-w-8 text-center text-xl font-bold text-[#1c1310]">{quantity}</span>
          <button
            type="button"
            className="ace-chip-soft"
            onClick={() => setQuantity((q) => Math.max(0, q - 1))}
            aria-label="Decrease quantity"
          >
            −
          </button>
          <PillButton className="ml-auto px-8">Trade now</PillButton>
        </div>
      </AceCard>

      {/* Key metrics */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard label="Total balance" value="$6,447.32" hint="Across 4 tokens" icon={<Wallet className="h-4 w-4" />} />
        <StatCard label="24h change" value="+3.93%" hint="+$243.21 today" icon={<TrendingUp className="h-4 w-4" />} />
        <StatCard label="Assets" value="4" hint="ETH, USDT, USDC, DAI" icon={<Zap className="h-4 w-4" />} />
        <StatCard label="KYC status" value={kycStatus.charAt(0).toUpperCase() + kycStatus.slice(1)} hint="Identity verification" icon={<CheckCircle2 className="h-4 w-4" />} />
      </div>

      {/* Wallet + swap / account sidebar */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
        <div className="space-y-5 lg:col-span-2">
          <WalletDisplay {...mockWallet} />
          <DexSwapper userBalance={mockWallet.balance} />
        </div>

        <div className="space-y-5">
          <AceCard className="p-6">
            <h3 className="ace-section-title">Account status</h3>
            <div className="mt-4 space-y-3">
              <ListRow
                icon={<CheckCircle2 className="h-4 w-4" />}
                title="Email verified"
                value="Verified"
                valueTone="green"
              />
              <ListRow
                icon={<Clock className="h-4 w-4" />}
                title="KYC status"
                value={kycStatus.charAt(0).toUpperCase() + kycStatus.slice(1)}
                valueTone={kycStatus === 'approved' ? 'green' : 'gold'}
              />
              <ListRow
                icon={<Lock className="h-4 w-4" />}
                title="2FA enabled"
                value="On"
                valueTone="green"
              />
            </div>
          </AceCard>

          <AceCard className="p-6">
            <h3 className="ace-section-title">Quick actions</h3>
            <div className="mt-4 space-y-3">
              <ListRow icon={<ArrowDownLeft className="h-4 w-4" />} title="View holdings" subtitle="All token balances" />
              <ListRow icon={<TrendingUp className="h-4 w-4" />} title="P2P marketplace" subtitle="Browse live offers" />
              <ListRow icon={<ArrowUpRight className="h-4 w-4" />} title="Account settings" subtitle="Profile and security" />
            </div>
          </AceCard>
        </div>
      </div>

      <TransactionHistory />
    </div>
  )
}
