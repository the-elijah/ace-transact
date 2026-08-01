'use client'

import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card } from '@/components/ui/card'
import { AlertCircle, Loader2, Plus, Trash2, Mail } from 'lucide-react'

interface Admin {
  id: string
  email: string
  name: string
  role: 'admin' | 'super_admin'
  emailVerified: boolean
  createdAt: string
}

export function AdminManagement() {
  const [admins, setAdmins] = useState<Admin[]>([])
  const [loading, setLoading] = useState(true)
  const [adding, setAdding] = useState(false)
  const [removing, setRemoving] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [showAddForm, setShowAddForm] = useState(false)
  const [formData, setFormData] = useState({ name: '', email: '' })

  useEffect(() => {
    fetchAdmins()
  }, [])

  async function fetchAdmins() {
    try {
      setLoading(true)
      setError(null)
      const response = await fetch('/api/admin/list')
      if (!response.ok) throw new Error('Failed to fetch admins')
      const data = await response.json()
      setAdmins(data.admins || [])
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch admins')
    } finally {
      setLoading(false)
    }
  }

  async function handleAddAdmin(e: React.FormEvent) {
    e.preventDefault()
    if (!formData.name || !formData.email) return

    try {
      setAdding(true)
      setError(null)
      const response = await fetch('/api/admin/add-admin', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      })

      if (!response.ok) {
        const data = await response.json()
        throw new Error(data.message || 'Failed to add admin')
      }

      setFormData({ name: '', email: '' })
      setShowAddForm(false)
      await fetchAdmins()
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to add admin')
    } finally {
      setAdding(false)
    }
  }

  async function handleRemoveAdmin(adminId: string) {
    if (!confirm('Are you sure you want to remove this admin?')) return

    try {
      setRemoving(adminId)
      setError(null)
      const response = await fetch('/api/admin/list', {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ adminId }),
      })

      if (!response.ok) {
        const data = await response.json()
        throw new Error(data.message || 'Failed to remove admin')
      }

      await fetchAdmins()
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to remove admin')
    } finally {
      setRemoving(null)
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <Loader2 className="w-6 h-6 text-emerald-500 animate-spin" />
      </div>
    )
  }

  return (
    <div className="space-y-4">
      {error && (
        <div className="flex items-center gap-2 p-3 bg-red-500/10 border border-red-500/20 rounded-lg">
          <AlertCircle className="w-5 h-5 text-red-500 shrink-0" />
          <p className="text-sm text-red-400">{error}</p>
        </div>
      )}

      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-white">Manage Admins</h3>
        <Button
          onClick={() => setShowAddForm(!showAddForm)}
          className="bg-emerald-500 hover:bg-emerald-600 text-white rounded-full h-10"
        >
          <Plus className="w-4 h-4 mr-2" />
          Add Admin
        </Button>
      </div>

      {showAddForm && (
        <Card className="p-4 bg-slate-900 border-slate-800">
          <form onSubmit={handleAddAdmin} className="space-y-3">
            <div>
              <label className="text-sm text-slate-400 block mb-1">Name</label>
              <Input
                value={formData.name}
                onChange={(e) =>
                  setFormData({ ...formData, name: e.target.value })
                }
                placeholder="Admin name"
                className="bg-slate-800 border-slate-700 text-white placeholder-slate-500 rounded-lg h-10"
              />
            </div>
            <div>
              <label className="text-sm text-slate-400 block mb-1">Email</label>
              <Input
                type="email"
                value={formData.email}
                onChange={(e) =>
                  setFormData({ ...formData, email: e.target.value })
                }
                placeholder="admin@example.com"
                className="bg-slate-800 border-slate-700 text-white placeholder-slate-500 rounded-lg h-10"
              />
            </div>
            <div className="flex gap-2">
              <Button
                type="submit"
                disabled={adding || !formData.name || !formData.email}
                className="flex-1 bg-emerald-500 hover:bg-emerald-600 text-white rounded-lg h-10 disabled:opacity-50"
              >
                {adding ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    Adding...
                  </>
                ) : (
                  'Add Admin'
                )}
              </Button>
              <Button
                type="button"
                onClick={() => setShowAddForm(false)}
                className="flex-1 bg-slate-800 hover:bg-slate-700 text-white rounded-lg h-10"
              >
                Cancel
              </Button>
            </div>
          </form>
        </Card>
      )}

      <div className="space-y-2">
        {admins.length === 0 ? (
          <p className="text-center text-slate-400 py-8">No admins yet</p>
        ) : (
          admins.map((admin) => (
            <Card
              key={admin.id}
              className="p-4 bg-slate-900 border-slate-800 flex items-center justify-between"
            >
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <p className="font-medium text-white">{admin.name}</p>
                  {admin.role === 'super_admin' && (
                    <span className="px-2 py-1 text-xs bg-emerald-500/20 text-emerald-400 rounded">
                      Super Admin
                    </span>
                  )}
                  {!admin.emailVerified && (
                    <Mail className="w-4 h-4 text-yellow-500" />
                  )}
                </div>
                <p className="text-sm text-slate-400">{admin.email}</p>
                <p className="text-xs text-slate-500 mt-1">
                  Added {new Date(admin.createdAt).toLocaleDateString()}
                </p>
              </div>
              {admin.role !== 'super_admin' && (
                <Button
                  onClick={() => handleRemoveAdmin(admin.id)}
                  disabled={removing === admin.id}
                  className="ml-2 bg-red-500/10 hover:bg-red-500/20 text-red-400 rounded-lg h-10 w-10 p-0 flex items-center justify-center"
                >
                  {removing === admin.id ? (
                    <Loader2 className="w-4 h-4 animate-spin" />
                  ) : (
                    <Trash2 className="w-4 h-4" />
                  )}
                </Button>
              )}
            </Card>
          ))
        )}
      </div>
    </div>
  )
}
