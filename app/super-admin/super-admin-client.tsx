'use client'

import { useState } from 'react'
import { AlertTriangle, FileText, Gauge, Lock, Settings, ShieldCheck, UserPlus, Users } from 'lucide-react'
import { RBACManagement } from '@/components/rbac-management'
import { AuditLogs } from '@/components/audit-logs'
import { AdminManagement } from '@/components/admin-management'
import { AceCard, BadgeIcon, Field, ListRow, Notice, PageHeader, PillButton, ProgressRow, StatCard, TabBar } from '@/components/ace-ui'

type SuperAdminTab = 'overview' | 'admins' | 'rbac' | 'audit' | 'settings'

const TABS = [
  { id: 'overview' as const, label: 'Overview', icon: <Gauge className="h-4 w-4" /> },
  { id: 'admins' as const, label: 'Manage Admins', icon: <UserPlus className="h-4 w-4" /> },
  { id: 'rbac' as const, label: 'RBAC Management', icon: <Users className="h-4 w-4" /> },
  { id: 'audit' as const, label: 'Audit Logs', icon: <FileText className="h-4 w-4" /> },
  { id: 'settings' as const, label: 'Settings', icon: <Settings className="h-4 w-4" /> },
]

export default function SuperAdminClient() {
  const [activeTab, setActiveTab] = useState<SuperAdminTab>('overview')

  return (
    <div className="ace-page space-y-6">
      <PageHeader
        eyebrow="Platform"
        title="Super Admin Control Panel"
        subtitle="Platform administration, RBAC management and audit trails."
        search="Search admins or logs"
      />

      <TabBar tabs={TABS} active={activeTab} onChange={setActiveTab} />

      {activeTab === 'overview' && (
        <div className="space-y-6">
          <Notice
            tone="danger"
            icon={<AlertTriangle className="h-5 w-5 text-[#b3452f]" />}
            title="System alerts"
            action={<PillButton className="h-11 px-6">Review now</PillButton>}
          >
            2 critical KYC violations flagged · 1 admin account with unusual activity · platform fee configuration needs review.
          </Notice>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <StatCard label="Total admins" value="8" hint="3 super admins" icon={<ShieldCheck className="h-4 w-4" />} />
            <StatCard label="Active users" value="2,547" hint="KYC verified: 1,842" icon={<Users className="h-4 w-4" />} />
            <StatCard label="Platform revenue" value="$127.4K" hint="This month" icon={<Gauge className="h-4 w-4" />} />
            <StatCard label="System health" value="99.97%" hint="Uptime" icon={<AlertTriangle className="h-4 w-4" />} />
          </div>

          <AceCard badge={<BadgeIcon icon={<span className="text-lg">🛠️</span>} />} className="p-6">
            <h2 className="ace-section-title">Emergency controls</h2>
            <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {[
                { title: 'Pause Trading', hint: 'Temporarily disable all P2P trades' },
                { title: 'Maintenance Mode', hint: 'Take platform offline for maintenance' },
                { title: 'Clear Cache', hint: 'Force refresh all cached data' },
                { title: 'Generate Report', hint: 'Export compliance report' },
              ].map((control) => (
                <button
                  key={control.title}
                  type="button"
                  className="rounded-[22px] bg-[#faf2ea] p-4 text-left transition hover:bg-[#f5ebe1]"
                >
                  <p className="text-sm font-bold text-[#1c1310]">{control.title}</p>
                  <p className="mt-1 text-xs text-[#7a675c]">{control.hint}</p>
                </button>
              ))}
            </div>
          </AceCard>

          <AceCard className="p-6">
            <h2 className="ace-section-title">Recent admin activity</h2>
            <div className="mt-4 space-y-3">
              {[
                { action: 'Approved 5 KYC applications', admin: 'Alice Johnson', time: '2 mins ago' },
                { action: 'Resolved dispute #1234', admin: 'Bob Smith', time: '15 mins ago' },
                { action: 'Updated platform fees', admin: 'Alice Johnson', time: '1 hour ago' },
                { action: 'Added new business admin', admin: 'Alice Johnson', time: '3 hours ago' },
              ].map((item) => (
                <ListRow key={item.action} title={item.action} subtitle={item.admin} value={item.time} />
              ))}
            </div>
          </AceCard>
        </div>
      )}

      {activeTab === 'rbac' && <RBACManagement />}
      {activeTab === 'audit' && <AuditLogs />}
      {activeTab === 'admins' && <AdminManagement />}

      {activeTab === 'settings' && (
        <AceCard badge={<BadgeIcon icon={<Lock className="h-4 w-4" />} />} className="p-6">
          <h2 className="ace-section-title">Platform configuration</h2>
          <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-3">
            <Field label="Base trading fee (%)">
              <input type="number" defaultValue="0.5" step="0.1" className="ace-field" />
            </Field>
            <Field label="Maximum fee (%)">
              <input type="number" defaultValue="2.0" step="0.1" className="ace-field" />
            </Field>
            <Field label="KYC timeout (hours)">
              <input type="number" defaultValue="24" className="ace-field" />
            </Field>
          </div>
          <div className="mt-5">
            <ProgressRow label="Platform configuration review" hint="Last reviewed 3 hours ago" value={92} />
          </div>
          <PillButton className="mt-6 w-full sm:w-auto">Save configuration</PillButton>
        </AceCard>
      )}
    </div>
  )
}
