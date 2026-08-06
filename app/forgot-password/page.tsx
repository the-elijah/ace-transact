'use client'

import { FormEvent, useState } from 'react'
import Link from 'next/link'
import { ArrowLeft, Mail, Wallet } from 'lucide-react'
import { authClient } from '@/lib/auth-client'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setError(null)
    setMessage(null)
    setLoading(true)

    try {
      const result = await authClient.requestPasswordReset({
        email,
        redirectTo: `${window.location.origin}/reset-password`,
      })
      if (result.error) {
        setError(result.error.message ?? 'Unable to send reset email.')
      } else {
        setMessage('If an account exists for this email, you will receive a reset link shortly.')
      }
    } catch (resetError) {
      setError(resetError instanceof Error ? resetError.message : 'Unable to send reset email.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="mobile-shell flex min-h-svh flex-col px-5 pb-8 pt-8">
      <div className="mb-16 flex items-center justify-between">
        <Link href="/sign-in" aria-label="Back to sign in" className="flex size-9 items-center justify-center rounded-full bg-card text-muted-foreground"><ArrowLeft className="size-4" /></Link>
        <div className="flex items-center gap-2 text-sm font-semibold"><span className="flex size-8 items-center justify-center rounded-xl bg-brand text-brand-foreground"><Wallet className="size-4" /></span>AceTransact</div>
        <span className="size-9" />
      </div>
      <div className="flex-1">
        <div className="mb-8"><div className="mb-5 flex size-12 items-center justify-center rounded-2xl bg-brand/10 text-brand"><Mail className="size-5" /></div><p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-brand">Account recovery</p><h1 className="text-3xl font-semibold tracking-tight">Forgot your password?</h1><p className="mt-2 max-w-xs text-sm leading-6 text-muted-foreground">Enter your email and we&apos;ll send a secure link to create a new password.</p></div>
        <form onSubmit={handleSubmit} className="flex flex-col gap-5">
          <div className="flex flex-col gap-2"><Label htmlFor="email" className="text-xs text-muted-foreground">Email address</Label><Input id="email" type="email" value={email} onChange={(event) => setEmail(event.target.value)} required autoComplete="email" className="h-12 rounded-xl border-border bg-card px-4" placeholder="you@example.com" /></div>
          {error && <p className="rounded-xl border border-destructive/30 bg-destructive/10 p-3 text-sm text-destructive" role="alert">{error}</p>}
          {message && <p className="rounded-xl border border-brand/30 bg-brand/10 p-3 text-sm text-brand" role="status">{message}</p>}
          <Button type="submit" disabled={loading} className="h-12 rounded-xl bg-brand font-semibold text-brand-foreground hover:bg-brand/90">{loading ? 'Sending link…' : 'Send reset link'}</Button>
        </form>
      </div>
      <p className="pt-8 text-center text-sm text-muted-foreground">Remembered your password? <Link href="/sign-in" className="font-semibold text-brand">Sign in</Link></p>
    </main>
  )
}
