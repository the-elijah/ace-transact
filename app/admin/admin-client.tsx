'use client'

import { useState } from 'react'
import { AlertCircle, BarChart3, CheckCircle2, FileCheck, TrendingUp, Users, XCircle } from 'lucide-react'
import { KYCVerification } from '@/components/kyc-verification'
import { DisputeResolution } from '@/components/dispute-resolution'
import { AceCard, BadgeIcon, ListRow, PageHeader, ProgressRow, StatCard, TabBar } from '@/components/ace-ui'

type AdminTab = 'overview' | 'kyc' | 'disputes'

const TABS = [
  { id: 'overview' as const, label: 'Overview', icon: <BarChart3 className="h-4 w-4" /> },
  { id: 'kyc' as const, label: 'KYC Verification', icon: <FileCheck className="h-4 w-4" /> },
  { id: 'disputes' as const, label: 'Disputes', icon: <AlertCircle className="h-4 w-4" /> },
]

export default function AdminClient() {
  const [activeTab, setActiveTab] = useState<AdminTab>('overview')

  return (
    <div className="ace-page space-y-6">
      <PageHeader
        eyebrow="Operations"
        title="Business Admin Portal"
        subtitle="Manage KYC verification and dispute resolution."
        search="Search users or trades"
      />

      <TabBar tabs={TABS} active={activeTab} onChange={setActiveTab} />

      {activeTab === 'overview' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <StatCard label="Total users" value="2,547" hint="+124 this month" icon={<Users className="h-4 w-4" />} />
            <StatCard label="KYC approved" value="1,842" hint="72.4% approval rate" icon={<CheckCircle2 className="h-4 w-4" />} />
            <StatCard label="Active disputes" value="23" hint="Avg resolution: 4.2 hrs" icon={<AlertCircle className="h-4 w-4" />} />
            <StatCard label="Platform volume" value="$18.2M" hint="+8.3% this week" icon={<TrendingUp className="h-4 w-4" />} />
          </div>

          <AceCard badge={<BadgeIcon icon={<span className="text-lg">🩺</span>} />} className="p-6">
            <h2 className="ace-section-title">System health</h2>
            <div className="mt-5 space-y-5">
              <ProgressRow label="KYC Processing" hint="71 pending reviews" value={75} />
              <ProgressRow label="Dispute Resolution" hint="8 open disputes" value={25} />
              <ProgressRow label="System Uptime" hint="99.97% this month" value={99.97} />
            </div>
          </AceCard>

          <AceCard className="p-6">
            <h2 className="ace-section-title">Recent activity</h2>
            <div className="mt-4 space-y-3">
              <ListRow
                icon={<CheckCircle2 className="h-4 w-4" />}
                title="KYC Approved: john_doe"
                subtitle="2 minutes ago"
                value="✓"
                valueTone="green"
              />
              <ListRow
                icon={<AlertCircle className="h-4 w-4" />}
                title="Dispute Created: Trade #12345"
                subtitle="5 minutes ago"
                value="!"
                valueTone="red"
              />
              <ListRow
                icon={<XCircle className="h-4 w-4" />}
                title="KYC Rejected: crypto_user"
                subtitle="12 minutes ago"
                value="✕"
                valueTone="red"
              />
            </div>
          </AceCard>
        </div>
      )}

      {activeTab === 'kyc' && <KYCVerification />}
      {activeTab === 'disputes' && <DisputeResolution />}
    </div>
  )
}
