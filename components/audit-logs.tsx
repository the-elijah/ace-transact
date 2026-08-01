'use client'

import { useState } from 'react'
import { BarChart3, FileText, Search, Download, Filter } from 'lucide-react'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, AreaChart, Area } from 'recharts'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'

interface AuditLog {
  id: string
  timestamp: Date
  adminId: string
  adminName: string
  action: string
  resource: string
  resourceId: string
  details: string
  severity: 'info' | 'warning' | 'critical'
  ipAddress: string
}

const MOCK_AUDIT_LOGS: AuditLog[] = [
  {
    id: 'log-001',
    timestamp: new Date(Date.now() - 300000),
    adminId: 'admin-001',
    adminName: 'Alice Johnson',
    action: 'APPROVED_KYC',
    resource: 'kyc_record',
    resourceId: 'kyc-001',
    details: 'Approved KYC for user john_doe',
    severity: 'info',
    ipAddress: '192.168.1.100',
  },
  {
    id: 'log-002',
    timestamp: new Date(Date.now() - 1800000),
    adminId: 'admin-002',
    adminName: 'Bob Smith',
    action: 'RESOLVED_DISPUTE',
    resource: 'dispute',
    resourceId: 'disp-001',
    details: 'Resolved dispute with resolution in favor of reporter',
    severity: 'warning',
    ipAddress: '192.168.1.101',
  },
  {
    id: 'log-003',
    timestamp: new Date(Date.now() - 3600000),
    adminId: 'admin-001',
    adminName: 'Alice Johnson',
    action: 'UPDATED_FEE_CONFIG',
    resource: 'fee_configuration',
    resourceId: 'fee-eth-usdt',
    details: 'Updated trading fee from 0.5% to 0.75%',
    severity: 'warning',
    ipAddress: '192.168.1.100',
  },
  {
    id: 'log-004',
    timestamp: new Date(Date.now() - 7200000),
    adminId: 'admin-003',
    adminName: 'Carol Davis',
    action: 'SUSPENDED_USER',
    resource: 'user',
    resourceId: 'user-456',
    details: 'Suspended user account due to policy violation',
    severity: 'critical',
    ipAddress: '192.168.1.102',
  },
  {
    id: 'log-005',
    timestamp: new Date(Date.now() - 10800000),
    adminId: 'admin-001',
    adminName: 'Alice Johnson',
    action: 'ADDED_ADMIN',
    resource: 'admin_user',
    resourceId: 'admin-003',
    details: 'Added new business admin: Carol Davis',
    severity: 'critical',
    ipAddress: '192.168.1.100',
  },
]

const ACTIVITY_CHART_DATA = [
  { time: '00:00', actions: 12 },
  { time: '04:00', actions: 8 },
  { time: '08:00', actions: 24 },
  { time: '12:00', actions: 18 },
  { time: '16:00', actions: 32 },
  { time: '20:00', actions: 28 },
  { time: '23:59', actions: 15 },
]

function getSeverityColor(severity: AuditLog['severity']) {
  switch (severity) {
    case 'info':
      return 'bg-blue-500/20 text-blue-300'
    case 'warning':
      return 'bg-amber-500/20 text-amber-300'
    case 'critical':
      return 'bg-red-500/20 text-red-300'
  }
}

export function AuditLogs() {
  const [searchQuery, setSearchQuery] = useState('')
  const [filterAction, setFilterAction] = useState<string>('all')
  const [filterSeverity, setFilterSeverity] = useState<'all' | 'info' | 'warning' | 'critical'>('all')

  const filteredLogs = MOCK_AUDIT_LOGS.filter(log =>
    (searchQuery === '' || 
      log.adminName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      log.details.toLowerCase().includes(searchQuery.toLowerCase())) &&
    (filterAction === 'all' || log.action === filterAction) &&
    (filterSeverity === 'all' || log.severity === filterSeverity)
  )

  const actions = [...new Set(MOCK_AUDIT_LOGS.map(l => l.action))]

  return (
    <div className="space-y-6">
      {/* Activity Chart */}
      <Card className="bg-slate-800 border-slate-700 p-6">
        <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
          <BarChart3 className="w-5 h-5" />
          Admin Activity Timeline
        </h3>
        <ResponsiveContainer width="100%" height={300}>
          <AreaChart data={ACTIVITY_CHART_DATA}>
            <defs>
              <linearGradient id="colorActions" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#10b981" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
            <XAxis dataKey="time" stroke="#94a3b8" />
            <YAxis stroke="#94a3b8" />
            <Tooltip
              contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #475569' }}
              labelStyle={{ color: '#fff' }}
            />
            <Area type="monotone" dataKey="actions" stroke="#10b981" fillOpacity={1} fill="url(#colorActions)" />
          </AreaChart>
        </ResponsiveContainer>
      </Card>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="bg-slate-800 border-slate-700 p-4">
          <p className="text-sm text-slate-400">Total Actions</p>
          <p className="text-2xl font-bold text-blue-400 mt-2">{MOCK_AUDIT_LOGS.length}</p>
        </Card>
        <Card className="bg-slate-800 border-slate-700 p-4">
          <p className="text-sm text-slate-400">Info Logs</p>
          <p className="text-2xl font-bold text-blue-300 mt-2">{MOCK_AUDIT_LOGS.filter(l => l.severity === 'info').length}</p>
        </Card>
        <Card className="bg-slate-800 border-slate-700 p-4">
          <p className="text-sm text-slate-400">Warnings</p>
          <p className="text-2xl font-bold text-amber-400 mt-2">{MOCK_AUDIT_LOGS.filter(l => l.severity === 'warning').length}</p>
        </Card>
        <Card className="bg-slate-800 border-slate-700 p-4">
          <p className="text-sm text-slate-400">Critical</p>
          <p className="text-2xl font-bold text-red-400 mt-2">{MOCK_AUDIT_LOGS.filter(l => l.severity === 'critical').length}</p>
        </Card>
      </div>

      {/* Search & Filters */}
      <Card className="bg-slate-800 border-slate-700 p-6">
        <div className="space-y-4">
          <div className="flex gap-2">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-3 w-4 h-4 text-slate-500" />
              <Input
                placeholder="Search logs..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="bg-slate-700 border-slate-600 text-white pl-10"
              />
            </div>
            <Button variant="outline" className="border-slate-600 text-slate-300 gap-2">
              <Download className="w-4 h-4" />
              Export
            </Button>
          </div>

          <div className="flex gap-2 flex-wrap">
            <Button
              variant={filterSeverity === 'all' ? 'default' : 'outline'}
              onClick={() => setFilterSeverity('all')}
              className={filterSeverity === 'all' ? 'bg-emerald-600' : 'border-slate-600 text-slate-300'}
            >
              <Filter className="w-4 h-4 mr-2" />
              All Severities
            </Button>
            {(['info', 'warning', 'critical'] as const).map(severity => (
              <Button
                key={severity}
                variant={filterSeverity === severity ? 'default' : 'outline'}
                onClick={() => setFilterSeverity(severity)}
                className={`${
                  filterSeverity === severity
                    ? severity === 'critical' ? 'bg-red-600' : severity === 'warning' ? 'bg-amber-600' : 'bg-blue-600'
                    : 'border-slate-600 text-slate-300'
                }`}
              >
                {severity.charAt(0).toUpperCase() + severity.slice(1)}
              </Button>
            ))}
          </div>
        </div>
      </Card>

      {/* Logs List */}
      <div className="space-y-3">
        {filteredLogs.map(log => (
          <Card key={log.id} className="bg-slate-800 border-slate-700 p-4">
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-8 h-8 rounded-full bg-slate-700 flex items-center justify-center text-xs font-bold text-white">
                    {log.adminName.charAt(0).toUpperCase()}
                  </div>
                  <div>
                    <p className="font-semibold text-white text-sm">{log.adminName}</p>
                    <p className="text-xs text-slate-500">{log.timestamp.toLocaleString()}</p>
                  </div>
                </div>
                <p className="text-sm text-slate-300 ml-11 mb-2">{log.details}</p>
                <div className="ml-11 flex gap-2 text-xs text-slate-500">
                  <span>{log.action}</span>
                  <span>•</span>
                  <span>{log.resource} ({log.resourceId})</span>
                  <span>•</span>
                  <span>{log.ipAddress}</span>
                </div>
              </div>
              <Badge className={`border-0 ${getSeverityColor(log.severity)}`}>
                {log.severity.charAt(0).toUpperCase() + log.severity.slice(1)}
              </Badge>
            </div>
          </Card>
        ))}
      </div>

      {filteredLogs.length === 0 && (
        <Card className="bg-slate-800 border-slate-700 p-12 text-center">
          <FileText className="w-12 h-12 text-slate-600 mx-auto mb-4" />
          <p className="text-slate-400">No logs matching your filters</p>
        </Card>
      )}
    </div>
  )
}
