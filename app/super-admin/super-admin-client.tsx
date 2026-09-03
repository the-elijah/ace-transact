'use client'

import { useState } from 'react'
import { Lock, Users, FileText, Settings, UserPlus } from 'lucide-react'
import { RBACManagement } from '@/components/rbac-management'
import { AuditLogs } from '@/components/audit-logs'
import { AdminManagement } from '@/components/admin-management'
import { Card } from '@/components/ui/card'

type SuperAdminTab = 'overview' | 'admins' | 'rbac' | 'audit' | 'settings'

export default function SuperAdminClient() {
  const [activeTab, setActiveTab] = useState<SuperAdminTab>('overview')

  return (
    <main className="min-h-screen bg-slate-950 text-white">
      {/* Header */}
      <div className="border-b border-slate-800 bg-slate-900/50 backdrop-blur-sm sticky top-16 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div>
            <h1 className="text-3xl font-bold text-white flex items-center gap-2">
              <Lock className="w-8 h-8 text-purple-400" />
              Super Admin Control Panel
            </h1>
            <p className="text-slate-400 mt-1">Platform administration, RBAC management, and audit trails</p>
          </div>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="border-b border-slate-800 bg-slate-900/50 sticky top-[calc(64px+24px)] z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex gap-8">
            <button
              onClick={() => setActiveTab('overview')}
              className={`py-4 px-2 border-b-2 transition-colors font-medium ${
                activeTab === 'overview'
                  ? 'border-purple-500 text-white'
                  : 'border-transparent text-slate-400 hover:text-white'
              }`}
            >
              Overview
            </button>
            <button
              onClick={() => setActiveTab('admins')}
              className={`py-4 px-2 border-b-2 transition-colors font-medium flex items-center gap-2 ${
                activeTab === 'admins'
                  ? 'border-purple-500 text-white'
                  : 'border-transparent text-slate-400 hover:text-white'
              }`}
            >
              <UserPlus className="w-4 h-4" />
              Manage Admins
            </button>
            <button
              onClick={() => setActiveTab('rbac')}
              className={`py-4 px-2 border-b-2 transition-colors font-medium flex items-center gap-2 ${
                activeTab === 'rbac'
                  ? 'border-purple-500 text-white'
                  : 'border-transparent text-slate-400 hover:text-white'
              }`}
            >
              <Users className="w-4 h-4" />
              RBAC Management
            </button>
            <button
              onClick={() => setActiveTab('audit')}
              className={`py-4 px-2 border-b-2 transition-colors font-medium flex items-center gap-2 ${
                activeTab === 'audit'
                  ? 'border-purple-500 text-white'
                  : 'border-transparent text-slate-400 hover:text-white'
              }`}
            >
              <FileText className="w-4 h-4" />
              Audit Logs
            </button>
            <button
              onClick={() => setActiveTab('settings')}
              className={`py-4 px-2 border-b-2 transition-colors font-medium flex items-center gap-2 ${
                activeTab === 'settings'
                  ? 'border-purple-500 text-white'
                  : 'border-transparent text-slate-400 hover:text-white'
              }`}
            >
              <Settings className="w-4 h-4" />
              Settings
            </button>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {activeTab === 'overview' && (
          <div className="space-y-8">
            {/* Critical Alerts */}
            <Card className="bg-red-900/20 border-red-700 p-6">
              <div className="flex items-start gap-4">
                <div className="text-3xl">⚠️</div>
                <div>
                  <h3 className="text-lg font-semibold text-red-100 mb-2">System Alerts</h3>
                  <ul className="text-sm text-red-200 space-y-1">
                    <li>• 2 critical KYC violations detected and flagged</li>
                    <li>• 1 admin account has unusual activity pattern</li>
                    <li>• Platform fee configuration needs review</li>
                  </ul>
                </div>
              </div>
            </Card>

            {/* Key Metrics */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <Card className="bg-slate-800 border-slate-700 p-6">
                <p className="text-sm text-slate-400 mb-2">Total Admins</p>
                <p className="text-3xl font-bold text-purple-400">8</p>
                <p className="text-xs text-slate-500 mt-2">3 super admins</p>
              </Card>
              <Card className="bg-slate-800 border-slate-700 p-6">
                <p className="text-sm text-slate-400 mb-2">Active Users</p>
                <p className="text-3xl font-bold text-blue-400">2,547</p>
                <p className="text-xs text-slate-500 mt-2">KYC verified: 1,842</p>
              </Card>
              <Card className="bg-slate-800 border-slate-700 p-6">
                <p className="text-sm text-slate-400 mb-2">Platform Revenue</p>
                <p className="text-3xl font-bold text-emerald-400">$127.4K</p>
                <p className="text-xs text-slate-500 mt-2">This month</p>
              </Card>
              <Card className="bg-slate-800 border-slate-700 p-6">
                <p className="text-sm text-slate-400 mb-2">System Health</p>
                <p className="text-3xl font-bold text-amber-400">99.97%</p>
                <p className="text-xs text-slate-500 mt-2">Uptime</p>
              </Card>
            </div>

            {/* Platform Controls */}
            <Card className="bg-slate-800 border-slate-700 p-6">
              <h3 className="text-lg font-semibold text-white mb-4">Emergency Controls</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <button className="p-4 bg-slate-700 hover:bg-slate-600 rounded-lg text-left transition-colors">
                  <p className="font-semibold text-white">Pause Trading</p>
                  <p className="text-sm text-slate-400 mt-1">Temporarily disable all P2P trades</p>
                </button>
                <button className="p-4 bg-slate-700 hover:bg-slate-600 rounded-lg text-left transition-colors">
                  <p className="font-semibold text-white">Maintenance Mode</p>
                  <p className="text-sm text-slate-400 mt-1">Take platform offline for maintenance</p>
                </button>
                <button className="p-4 bg-slate-700 hover:bg-slate-600 rounded-lg text-left transition-colors">
                  <p className="font-semibold text-white">Clear Cache</p>
                  <p className="text-sm text-slate-400 mt-1">Force refresh all cached data</p>
                </button>
                <button className="p-4 bg-slate-700 hover:bg-slate-600 rounded-lg text-left transition-colors">
                  <p className="font-semibold text-white">Generate Report</p>
                  <p className="text-sm text-slate-400 mt-1">Export compliance report</p>
                </button>
              </div>
            </Card>

            {/* Recent Activity */}
            <Card className="bg-slate-800 border-slate-700 p-6">
              <h3 className="text-lg font-semibold text-white mb-4">Recent Admin Activity</h3>
              <div className="space-y-3">
                {
                  [
                    { action: 'Approved 5 KYC applications', admin: 'Alice Johnson', time: '2 mins ago' },
                    { action: 'Resolved dispute #1234', admin: 'Bob Smith', time: '15 mins ago' },
                    { action: 'Updated platform fees', admin: 'Alice Johnson', time: '1 hour ago' },
                    { action: 'Added new business admin', admin: 'Alice Johnson', time: '3 hours ago' },
                  ].map((item, idx) => (
                    <div key={idx} className="flex items-center justify-between p-3 bg-slate-900 rounded-lg">
                      <div>
                        <p className="text-white font-medium text-sm">{item.action}</p>
                        <p className="text-xs text-slate-500">{item.admin}</p>
                      </div>
                      <p className="text-xs text-slate-400">{item.time}</p>
                    </div>
                  ))}
              </div>
            </Card>
          </div>
        )}

        {activeTab === 'rbac' && <RBACManagement />}
        {activeTab === 'audit' && <AuditLogs />}
        {activeTab === 'admins' && <AdminManagement />}

        {activeTab === 'settings' && (
          <div className="space-y-6">
            <Card className="bg-slate-800 border-slate-700 p-6">
              <h3 className="text-lg font-semibold text-white mb-4">Platform Configuration</h3>
              <div className="space-y-4">
                <div>
                  <label className="text-sm text-slate-400 mb-2 block">Base Trading Fee (%)</label>
                  <input
                    type="number"
                    defaultValue="0.5"
                    step="0.1"
                    className="w-full bg-slate-700 border border-slate-600 rounded-lg px-3 py-2 text-white"
                  />
                </div>
                <div>
                  <label className="text-sm text-slate-400 mb-2 block">Maximum Fee (%)</label>
                  <input
                    type="number"
                    defaultValue="2.0"
                    step="0.1"
                    className="w-full bg-slate-700 border border-slate-600 rounded-lg px-3 py-2 text-white"
                  />
                </div>
                <div>
                  <label className="text-sm text-slate-400 mb-2 block">KYC Verification Timeout (hours)</label>
                  <input
                    type="number"
                    defaultValue="24"
                    className="w-full bg-slate-700 border border-slate-600 rounded-lg px-3 py-2 text-white"
                  />
                </div>
                <button className="w-full bg-purple-600 hover:bg-purple-700 text-white font-semibold py-2 rounded-lg transition-colors">
                  Save Configuration
                </button>
              </div>
            </Card>
          </div>
        )}
      </div>
    </main>
  )
}
