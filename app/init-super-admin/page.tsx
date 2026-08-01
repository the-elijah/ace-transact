'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card } from '@/components/ui/card'
import { AlertCircle, Loader2 } from 'lucide-react'
import { useRouter } from 'next/navigation'

export default function InitSuperAdminPage() {
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
  })

  async function handleCreateSuperAdmin(e: React.FormEvent) {
    e.preventDefault()
    
    if (!formData.name || !formData.email || !formData.password) {
      setError('All fields are required')
      return
    }

    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match')
      return
    }

    if (formData.password.length < 6) {
      setError('Password must be at least 6 characters')
      return
    }

    try {
      setLoading(true)
      setError(null)
      
      const response = await fetch('/api/admin/init-super-admin', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          password: formData.password,
        }),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Failed to create super admin')
      }

      // Redirect to super admin dashboard
      setTimeout(() => {
        router.push('/super-admin')
      }, 1500)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to create super admin')
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="min-h-screen bg-linear-to-b from-slate-950 to-slate-900 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <div className="text-5xl font-bold text-emerald-500 mb-2">🔐</div>
          <h1 className="text-3xl font-bold text-white">Set Up Super Admin</h1>
          <p className="text-slate-400 mt-2">Initialize the platform's super admin account</p>
        </div>

        <Card className="bg-slate-900 border-slate-800 p-6">
          {error && (
            <div className="flex items-center gap-2 p-3 bg-red-500/10 border border-red-500/20 rounded-lg mb-4">
              <AlertCircle className="w-5 h-5 text-red-500 shrink-0" />
              <p className="text-sm text-red-400">{error}</p>
            </div>
          )}

          <form onSubmit={handleCreateSuperAdmin} className="space-y-4">
            <div>
              <label className="text-sm font-medium text-white block mb-2">
                Full Name
              </label>
              <Input
                value={formData.name}
                onChange={(e) =>
                  setFormData({ ...formData, name: e.target.value })
                }
                placeholder="Your name"
                disabled={loading}
                className="bg-slate-800 border-slate-700 text-white placeholder-slate-500 rounded-lg h-11"
              />
            </div>

            <div>
              <label className="text-sm font-medium text-white block mb-2">
                Email Address
              </label>
              <Input
                type="email"
                value={formData.email}
                onChange={(e) =>
                  setFormData({ ...formData, email: e.target.value })
                }
                placeholder="admin@example.com"
                disabled={loading}
                className="bg-slate-800 border-slate-700 text-white placeholder-slate-500 rounded-lg h-11"
              />
            </div>

            <div>
              <label className="text-sm font-medium text-white block mb-2">
                Password
              </label>
              <Input
                type="password"
                value={formData.password}
                onChange={(e) =>
                  setFormData({ ...formData, password: e.target.value })
                }
                placeholder="••••••••"
                disabled={loading}
                className="bg-slate-800 border-slate-700 text-white placeholder-slate-500 rounded-lg h-11"
              />
              <p className="text-xs text-slate-400 mt-1">Min. 6 characters</p>
            </div>

            <div>
              <label className="text-sm font-medium text-white block mb-2">
                Confirm Password
              </label>
              <Input
                type="password"
                value={formData.confirmPassword}
                onChange={(e) =>
                  setFormData({ ...formData, confirmPassword: e.target.value })
                }
                placeholder="••••••••"
                disabled={loading}
                className="bg-slate-800 border-slate-700 text-white placeholder-slate-500 rounded-lg h-11"
              />
            </div>

            <Button
              type="submit"
              disabled={loading}
              className="w-full bg-emerald-500 hover:bg-emerald-600 text-white font-semibold h-11 rounded-lg disabled:opacity-50"
            >
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  Creating Super Admin...
                </>
              ) : (
                'Create Super Admin Account'
              )}
            </Button>
          </form>

          <div className="mt-6 p-4 bg-slate-800/50 border border-slate-700 rounded-lg">
            <p className="text-xs text-slate-400">
              ⚠️ This is a one-time setup. Once created, only this super admin can add other admins and manage the platform.
            </p>
          </div>
        </Card>
      </div>
    </main>
  )
}
