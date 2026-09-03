'use client'

import { useState } from 'react'
import { KYCVerification } from '@/components/kyc-verification'
import { DisputeResolution } from '@/components/dispute-resolution'
import { Card } from '@/components/ui/card'
import { BarChart3, FileCheck, AlertCircle } from 'lucide-react'

type AdminTab = 'kyc' | 'disputes' | 'overview'

export default function AdminClient() {
  const [activeTab, setActiveTab] = useState<AdminTab>('overview')

  return (
    <main className="min-h-screen bg-slate-950 text-white">
      {/* Header */}
      <div className="border-b border-slate-800 bg-slate-900/50 backdrop-blur-sm sticky top-16 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div>
            <h1 className="text-3xl font-bold text-white flex items-center gap-2">
              <BarChart3 className="w-8 h-8 text-blue-400" />
              Business Admin Portal
            </h1>
            <p className="text-slate-400 mt-1">Manage KYC verification and dispute resolution</p>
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
                  ? 'border-emerald-500 text-white'
                  : 'border-transparent text-slate-400 hover:text-white'
              }`}
            >
              Overview
            </button>
            <button
              onClick={() => setActiveTab('kyc')}
              className={`py-4 px-2 border-b-2 transition-colors font-medium flex items-center gap-2 ${
                activeTab === 'kyc'
                  ? 'border-emerald-500 text-white'
                  : 'border-transparent text-slate-400 hover:text-white'
              }`}
            >
              <FileCheck className="w-4 h-4" />
              KYC Verification
            </button>
            <button
              onClick={() => setActiveTab('disputes')}
              className={`py-4 px-2 border-b-2 transition-colors font-medium flex items-center gap-2 ${
                activeTab === 'disputes'
                  ? 'border-emerald-500 text-white'
                  : 'border-transparent text-slate-400 hover:text-white'
              }`}
            >
              <AlertCircle className="w-4 h-4" />
              Disputes
            </button>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {activeTab === 'overview' && (
          <div className="space-y-8">
            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <Card className="bg-slate-800 border-slate-700 p-6">
                <p className="text-sm text-slate-400 mb-2">Total Users</p>
                <p className="text-3xl font-bold text-blue-400">2,547</p>
                <p className="text-xs text-slate-500 mt-2">+124 this month</p>
              </Card>
              <Card className="bg-slate-800 border-slate-700 p-6">
                <p className="text-sm text-slate-400 mb-2">KYC Approved</p>
                <p className="text-3xl font-bold text-emerald-400">1,842</p>
                <p className="text-xs text-slate-500 mt-2">72.4% approval rate</p>
              </Card>
              <Card className="bg-slate-800 border-slate-700 p-6">
                <p className="text-sm text-slate-400 mb-2">Active Disputes</p>
                <p className="text-3xl font-bold text-amber-400">23</p>
                <p className="text-xs text-slate-500 mt-2">Avg resolution: 4.2 hrs</p>
              </Card>
              <Card className="bg-slate-800 border-slate-700 p-6">
                <p className="text-sm text-slate-400 mb-2">Platform Volume</p>
                <p className="text-3xl font-bold text-purple-400">$18.2M</p>
                <p className="text-xs text-slate-500 mt-2">+8.3% this week</p>
              </Card>
            </div>

            {/* Quick Actions */}
            <Card className="bg-slate-800 border-slate-700 p-6">
              <h3 className="text-lg font-semibold text-white mb-4">System Health</h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium text-white">KYC Processing</p>
                    <p className="text-sm text-slate-400">71 pending reviews</p>
                  </div>
                  <div className="w-32 h-2 bg-slate-700 rounded-full overflow-hidden">
                    <div className="w-3/4 h-full bg-gradient-to-r from-amber-500 to-amber-400" />
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium text-white">Dispute Resolution</p>
                    <p className="text-sm text-slate-400">8 open disputes</p>
                  </div>
                  <div className="w-32 h-2 bg-slate-700 rounded-full overflow-hidden">
                    <div className="w-1/4 h-full bg-gradient-to-r from-red-500 to-red-400" />
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium text-white">System Uptime</p>
                    <p className="text-sm text-slate-400">99.97% this month</p>
                  </div>
                  <div className="w-32 h-2 bg-slate-700 rounded-full overflow-hidden">
                    <div className="w-full h-full bg-gradient-to-r from-emerald-500 to-emerald-400" />
                  </div>
                </div>
              </div>
            </Card>

            {/* Recent Activity */}
            <Card className="bg-slate-800 border-slate-700 p-6">
              <h3 className="text-lg font-semibold text-white mb-4">Recent Activity</h3>
              <div className="space-y-3">
                <div className="flex items-center justify-between p-3 bg-slate-900 rounded-lg">
                  <div>
                    <p className="text-white font-medium">KYC Approved: john_doe</p>
                    <p className="text-xs text-slate-400">2 minutes ago</p>
                  </div>
                  <span className="text-emerald-400 text-sm font-semibold">✓</span>
                </div>
                <div className="flex items-center justify-between p-3 bg-slate-900 rounded-lg">
                  <div>
                    <p className="text-white font-medium">Dispute Created: Trade #12345</p>
                    <p className="text-xs text-slate-400">5 minutes ago</p>
                  </div>
                  <span className="text-red-400 text-sm font-semibold">!</span>
                </div>
                <div className="flex items-center justify-between p-3 bg-slate-900 rounded-lg">
                  <div>
                    <p className="text-white font-medium">KYC Rejected: crypto_user</p>
                    <p className="text-xs text-slate-400">12 minutes ago</p>
                  </div>
                  <span className="text-red-400 text-sm font-semibold">✕</span>
                </div>
              </div>
            </Card>
          </div>
        )}

        {activeTab === 'kyc' && <KYCVerification />}
        {activeTab === 'disputes' && <DisputeResolution />}
      </div>
    </main>
  )
}
