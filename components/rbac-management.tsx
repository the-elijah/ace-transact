'use client'

import { useState } from 'react'
import { Shield, Plus, Trash2, Edit2, CheckCircle2, Clock } from 'lucide-react'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'

interface AdminUser {
  id: string
  email: string
  name: string
  role: 'super_admin' | 'business_admin' | 'user'
  permissions: string[]
  status: 'active' | 'inactive'
  createdAt: Date
  lastActivity: Date
}

const AVAILABLE_PERMISSIONS = [
  'manage_users',
  'verify_kyc',
  'resolve_disputes',
  'view_audit_logs',
  'manage_fees',
  'suspend_accounts',
  'view_platform_metrics',
  'manage_admins',
]

const MOCK_ADMIN_USERS: AdminUser[] = [
  {
    id: 'admin-001',
    email: 'alice@acetransact.com',
    name: 'Alice Johnson',
    role: 'super_admin',
    permissions: AVAILABLE_PERMISSIONS,
    status: 'active',
    createdAt: new Date('2024-01-15'),
    lastActivity: new Date(Date.now() - 300000),
  },
  {
    id: 'admin-002',
    email: 'bob@acetransact.com',
    name: 'Bob Smith',
    role: 'business_admin',
    permissions: ['verify_kyc', 'resolve_disputes', 'view_audit_logs'],
    status: 'active',
    createdAt: new Date('2024-02-20'),
    lastActivity: new Date(Date.now() - 3600000),
  },
  {
    id: 'admin-003',
    email: 'carol@acetransact.com',
    name: 'Carol Davis',
    role: 'business_admin',
    permissions: ['verify_kyc', 'resolve_disputes'],
    status: 'active',
    createdAt: new Date('2024-03-10'),
    lastActivity: new Date(Date.now() - 7200000),
  },
]

export function RBACManagement() {
  const [adminUsers, setAdminUsers] = useState<AdminUser[]>(MOCK_ADMIN_USERS)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [showAddForm, setShowAddForm] = useState(false)
  const [newEmail, setNewEmail] = useState('')
  const [newRole, setNewRole] = useState<'business_admin' | 'super_admin'>('business_admin')

  return (
    <div className="space-y-6">
      {/* Header Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="bg-slate-800 border-slate-700 p-6">
          <p className="text-sm text-slate-400 mb-2">Total Admins</p>
          <p className="text-3xl font-bold text-blue-400">{adminUsers.length}</p>
        </Card>
        <Card className="bg-slate-800 border-slate-700 p-6">
          <p className="text-sm text-slate-400 mb-2">Active Admins</p>
          <p className="text-3xl font-bold text-emerald-400">{adminUsers.filter(a => a.status === 'active').length}</p>
        </Card>
        <Card className="bg-slate-800 border-slate-700 p-6">
          <p className="text-sm text-slate-400 mb-2">Super Admins</p>
          <p className="text-3xl font-bold text-purple-400">{adminUsers.filter(a => a.role === 'super_admin').length}</p>
        </Card>
      </div>

      {/* Add Admin Form */}
      {showAddForm && (
        <Card className="bg-slate-800 border-emerald-700 p-6 border-2">
          <h3 className="text-lg font-semibold text-white mb-4">Add New Admin</h3>
          <div className="space-y-4">
            <div>
              <label className="text-sm text-slate-400 mb-2 block">Email</label>
              <Input
                type="email"
                value={newEmail}
                onChange={(e) => setNewEmail(e.target.value)}
                placeholder="admin@example.com"
                className="bg-slate-700 border-slate-600 text-white"
              />
            </div>
            <div>
              <label className="text-sm text-slate-400 mb-2 block">Role</label>
              <select
                value={newRole}
                onChange={(e) => setNewRole(e.target.value as 'business_admin' | 'super_admin')}
                className="w-full bg-slate-700 border border-slate-600 rounded-lg px-3 py-2 text-white"
              >
                <option value="business_admin">Business Admin</option>
                <option value="super_admin">Super Admin</option>
              </select>
            </div>
            <div className="flex gap-3">
              <Button
                onClick={() => {
                  setShowAddForm(false)
                  setNewEmail('')
                }}
                variant="outline"
                className="flex-1 border-slate-600"
              >
                Cancel
              </Button>
              <Button className="flex-1 bg-emerald-600 hover:bg-emerald-700">
                Add Admin
              </Button>
            </div>
          </div>
        </Card>
      )}

      {/* Add Button */}
      {!showAddForm && (
        <Button
          onClick={() => setShowAddForm(true)}
          className="bg-emerald-600 hover:bg-emerald-700 gap-2 w-full"
        >
          <Plus className="w-4 h-4" />
          Add New Admin
        </Button>
      )}

      {/* Admin Users List */}
      <div className="space-y-4">
        {adminUsers.map((admin) => (
          <Card
            key={admin.id}
            className="bg-slate-800 border-slate-700 p-6"
          >
            <div className="flex items-start justify-between mb-4">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-400 to-purple-500 flex items-center justify-center text-white font-bold">
                    {admin.name.charAt(0).toUpperCase()}
                  </div>
                  <div>
                    <p className="font-semibold text-white">{admin.name}</p>
                    <p className="text-sm text-slate-400">{admin.email}</p>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <Badge className={`border-0 ${
                  admin.status === 'active'
                    ? 'bg-emerald-500/20 text-emerald-300'
                    : 'bg-slate-600 text-slate-300'
                }`}>
                  {admin.status === 'active' ? <CheckCircle2 className="w-3 h-3 mr-1 inline" /> : <Clock className="w-3 h-3 mr-1 inline" />}
                  {admin.status.charAt(0).toUpperCase() + admin.status.slice(1)}
                </Badge>
                <Badge className={`border-0 ${
                  admin.role === 'super_admin'
                    ? 'bg-purple-500/20 text-purple-300'
                    : 'bg-blue-500/20 text-blue-300'
                }`}>
                  <Shield className="w-3 h-3 mr-1 inline" />
                  {admin.role === 'super_admin' ? 'Super Admin' : 'Business Admin'}
                </Badge>
              </div>
            </div>

            {/* Permissions */}
            <div className="mb-4">
              <p className="text-sm text-slate-400 mb-2">Permissions</p>
              <div className="flex flex-wrap gap-2">
                {admin.permissions.map((perm) => (
                  <Badge key={perm} variant="outline" className="border-slate-600 text-xs">
                    {perm.replace(/_/g, ' ')}
                  </Badge>
                ))}
              </div>
            </div>

            {/* Activity Info */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-4 border-t border-slate-700">
              <div>
                <p className="text-xs text-slate-500">Created</p>
                <p className="text-sm font-semibold text-white">{admin.createdAt.toLocaleDateString()}</p>
              </div>
              <div>
                <p className="text-xs text-slate-500">Last Activity</p>
                <p className="text-sm font-semibold text-white">
                  {Math.floor((Date.now() - admin.lastActivity.getTime()) / 60000)} mins ago
                </p>
              </div>
              <div className="col-span-2 flex gap-2">
                <Button
                  size="sm"
                  variant="outline"
                  className="flex-1 border-slate-600 text-slate-300 gap-2"
                  onClick={() => setEditingId(admin.id)}
                >
                  <Edit2 className="w-4 h-4" />
                  Edit
                </Button>
                <Button
                  size="sm"
                  variant="outline"
                  className="flex-1 border-red-600/50 text-red-400 hover:bg-red-500/10 gap-2"
                >
                  <Trash2 className="w-4 h-4" />
                  Remove
                </Button>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  )
}
