'use client'

import { useState } from 'react'
import { Lock, Users, FileText, Settings, UserPlus, Activity } from 'lucide-react'
import { RBACManagement } from '@/components/rbac-management'
import { AuditLogs } from '@/components/audit-logs'
import { AdminManagement } from '@/components/admin-management'
import { AceCard, PageHeader, PillButton, StatCard, TabBar } from '@/components/ace-ui'

type SuperAdminTab = 'overview' | 'admins' | 'rbac' | 'audit' | 'settings'

const CONTROLS = [
  { title: 'Pause trading', detail: 'Temporarily disable all P2P trades' },
  { title: 'Maintenance mode', detail: 'Take platform offline for maintenance' },
  { title: 'Clear cache', detail: 'Force refresh all cached data' },
  { title: 'Generate report', detail: 'Export compliance report' },
]

const ADMIN_ACTIVITY = [
  { action: 'Approved 5 KYC applications', admin: 'Alice Johnson', time: '2 mins ago' },
  { action: 'Resolved dispute #1234', admin: 'Bob Smith', time: '15 mins ago' },
  { action: 'Updated platform fees', admin: 'Alice Johnson', time: '1 hour ago' },
  { action: 'Added new business admin', admin: 'Alice Johnson', time: '3 hours ago' },
]

export default function SuperAdminClient() {
  const [activeTab, setActiveTab] = useState<SuperAdminTab>('overview')

  return (
    <main className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
      <PageHeader
        eyebrow="Restricted"
        title="Super admin"
        subtitle="Platform administration, RBAC management and audit trails."
      />

      <TabBar<SuperAdminTab>
        active={activeTab}
        onChange={setActiveTab}
        tabs={[
          { id: 'overview', label: 'Overview', icon: <Activity className="h-4 w-4" /> },
          { id: 'admins', label: 'Manage admins', icon: <UserPlus className="h-4 w-4" /> },
          { id: 'rbac', label: 'RBAC', icon: <Users className="h-4 w-4" /> },
          { id: 'audit', label: 'Audit logs', icon: <FileText className="h-4 w-4" /> },
          { id: 'settings', label: 'Settings', icon: <Settings className="h-4 w-4" /> },
        ]}
      />

      {activeTab === 'overview' && (
        <div className="space-y-6">
          <AceCard className="p-6">
            <div className="flex items-start gap-4">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#f7e6e2]">
                <Lock className="h-5 w-5 text-[#b3452f]" />
              </span>
              <div>
                <h2 className="text-lg font-bold text-[#1c1310]">System alerts</h2>
                <ul className="mt-2 space-y-1 text-sm text-[#4a3a32]">
                  <li>• 2 critical KYC violations detected and flagged</li>
                  <li>• 1 admin account has an unusual activity pattern</li>
                  <li>• Platform fee configuration needs review</li>
                </ul>
              </div>
            </div>
          </AceCard>

          <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
            <StatCard label="Total admins" value="8" hint="3 super admins" tone="accent" />
            <StatCard label="Active users" value="2,547" hint="KYC verified: 1,842" />
            <StatCard label="Platform revenue" value="$127.4K" hint="This month" tone="positive" />
            <StatCard label="System health" value="99.97%" hint="Uptime" />
          </div>

          <AceCard className="p-6">
            <h2 className="text-lg font-bold text-[#1c1310]">Emergency controls</h2>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {CONTROLS.map((control) => (
                <button
                  key={control.title}
                  type="button"
                  className="rounded-3xl bg-[#faf2ea] p-4 text-left transition hover:bg-[#f6ece3]"
                >
                  <p className="text-sm font-semibold text-[#1c1310]">{control.title}</p>
                  <p className="mt-1 text-xs text-[#7a675c]">{control.detail}</p>
                </button>
              ))}
            </div>
          </AceCard>

          <AceCard className="p-6">
            <h2 className="text-lg font-bold text-[#1c1310]">Recent admin activity</h2>
            <div className="mt-4 space-y-3">
              {ADMIN_ACTIVITY.map((item) => (
                <div
                  key={item.action}
                  className="flex items-center justify-between rounded-3xl bg-[#faf2ea] px-4 py-3"
                >
                  <div>
                    <p className="text-sm font-semibold text-[#1c1310]">{item.action}</p>
                    <p className="text-xs text-[#7a675c]">{item.admin}</p>
                  </div>
                  <p className="text-xs text-[#7a675c]">{item.time}</p>
                </div>
              ))}
            </div>
          </AceCard>
        </div>
      )}

      {activeTab === 'rbac' && <RBACManagement />}
      {activeTab === 'audit' && <AuditLogs />}
      {activeTab === 'admins' && <AdminManagement />}

      {activeTab === 'settings' && (
        <AceCard className="p-6">
          <h2 className="text-lg font-bold text-[#1c1310]">Platform configuration</h2>
          <div className="mt-5 space-y-4">
            {[
              { label: 'Base trading fee (%)', value: '0.5', step: '0.1' },
              { label: 'Maximum fee (%)', value: '2.0', step: '0.1' },
              { label: 'KYC verification timeout (hours)', value: '24', step: '1' },
            ].map((field) => (
              <label key={field.label} className="block">
                <span className="mb-2 block text-xs font-semibold uppercase tracking-wide text-[#7a675c]">
                  {field.label}
                </span>
                <input
                  type="number"
                  defaultValue={field.value}
                  step={field.step}
                  className="h-12 w-full rounded-2xl border-0 bg-[#faf2ea] px-4 text-sm font-semibold text-[#1c1310] outline-none focus:ring-2 focus:ring-[#8c6f58]/40"
                />
              </label>
            ))}
            <PillButton className="w-full">Save configuration</PillButton>
          </div>
        </AceCard>
      )}
    </main>
  )
}
