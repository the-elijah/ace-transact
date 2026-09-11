'use client'

import { useState } from 'react'
import { KYCVerification } from '@/components/kyc-verification'
import { DisputeResolution } from '@/components/dispute-resolution'
import { BarChart3, FileCheck, AlertCircle, Activity } from 'lucide-react'
import { AceCard, PageHeader, StatCard, TabBar } from '@/components/ace-ui'

type AdminTab = 'overview' | 'kyc' | 'disputes'

const HEALTH = [
  { label: 'KYC processing', detail: '71 pending reviews', pct: 75, color: '#e8b44d' },
  { label: 'Dispute resolution', detail: '8 open disputes', pct: 25, color: '#b3452f' },
  { label: 'System uptime', detail: '99.97% this month', pct: 100, color: '#3f7a55' },
]

const ACTIVITY = [
  { title: 'KYC approved: john_doe', time: '2 minutes ago', mark: '✓', tone: 'text-[#3f7a55]' },
  { title: 'Dispute created: Trade #12345', time: '5 minutes ago', mark: '!', tone: 'text-[#b3452f]' },
  { title: 'KYC rejected: crypto_user', time: '12 minutes ago', mark: '✕', tone: 'text-[#b3452f]' },
]

export default function AdminClient() {
  const [activeTab, setActiveTab] = useState<AdminTab>('overview')

  return (
    <main className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
      <PageHeader
        eyebrow="Operations"
        title="Business admin"
        subtitle="Manage KYC verification and dispute resolution across the platform."
      />

      <TabBar<AdminTab>
        active={activeTab}
        onChange={setActiveTab}
        tabs={[
          { id: 'overview', label: 'Overview', icon: <Activity className="h-4 w-4" /> },
          { id: 'kyc', label: 'KYC verification', icon: <FileCheck className="h-4 w-4" /> },
          { id: 'disputes', label: 'Disputes', icon: <AlertCircle className="h-4 w-4" /> },
        ]}
      />

      {activeTab === 'overview' && (
        <div className="space-y-6">
          <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
            <StatCard label="Total users" value="2,547" hint="+124 this month" tone="accent" />
            <StatCard label="KYC approved" value="1,842" hint="72.4% approval rate" tone="positive" />
            <StatCard label="Active disputes" value="23" hint="Avg resolution: 4.2 hrs" tone="negative" />
            <StatCard label="Platform volume" value="$18.2M" hint="+8.3% this week" />
          </div>

          <AceCard className="p-6">
            <div className="flex items-center gap-2">
              <BarChart3 className="h-5 w-5 text-[#8c6f58]" />
              <h2 className="text-lg font-bold text-[#1c1310]">System health</h2>
            </div>
            <div className="mt-5 space-y-5">
              {HEALTH.map((row) => (
                <div key={row.label} className="flex items-center justify-between gap-6">
                  <div>
                    <p className="text-sm font-semibold text-[#1c1310]">{row.label}</p>
                    <p className="text-xs text-[#7a675c]">{row.detail}</p>
                  </div>
                  <div className="h-2 w-32 overflow-hidden rounded-full bg-[#f3e7dc]">
                    <div
                      className="h-full rounded-full"
                      style={{ width: `${row.pct}%`, background: row.color }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </AceCard>

          <AceCard className="p-6">
            <h2 className="text-lg font-bold text-[#1c1310]">Recent activity</h2>
            <div className="mt-4 space-y-3">
              {ACTIVITY.map((item) => (
                <div
                  key={item.title}
                  className="flex items-center justify-between rounded-3xl bg-[#faf2ea] px-4 py-3"
                >
                  <div>
                    <p className="text-sm font-semibold text-[#1c1310]">{item.title}</p>
                    <p className="text-xs text-[#7a675c]">{item.time}</p>
                  </div>
                  <span className={`text-sm font-bold ${item.tone}`}>{item.mark}</span>
                </div>
              ))}
            </div>
          </AceCard>
        </div>
      )}

      {activeTab === 'kyc' && <KYCVerification />}
      {activeTab === 'disputes' && <DisputeResolution />}
    </main>
  )
}
