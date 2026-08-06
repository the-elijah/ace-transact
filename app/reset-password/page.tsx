'use client'

import { FormEvent, Suspense, useState } from 'react'
import Link from 'next/link'
import { ArrowLeft, Eye, EyeOff, KeyRound, Wallet } from 'lucide-react'
import { useSearchParams } from 'next/navigation'
import { authClient } from '@/lib/auth-client'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'

function ResetPasswordForm() {
  const searchParams = useSearchParams()
  const token = searchParams.get('token') ?? ''
  const [password, setPassword] = useState('')
  const [confirmation, setConfirmation] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmation, setShowConfirmation] = useState(false)
  const [error, setError] = useState<string | null>(searchParams.get('error') ? 'This reset link is invalid or expired.' : null)
  const [success, setSuccess] = useState(false)
  const [loading, setLoading] = useState(false)

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setError(null)
    if (!token) {
      setError('This reset link is invalid or expired.')
      return
    }
    if (password !== confirmation) {
      setError('Passwords do not match.')
      return
    }
    setLoading(true)

    try {
      const result = await authClient.resetPassword({ newPassword: password, token })
      if (result.error) {
        setError(result.error.message ?? 'Unable to reset password.')
      } else {
        setSuccess(true)
      }
    } catch (resetError) {
      setError(resetError instanceof Error ? resetError.message : 'Unable to reset password.')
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
        <div className="mb-8"><div className="mb-5 flex size-12 items-center justify-center rounded-2xl bg-brand/10 text-brand"><KeyRound className="size-5" /></div><p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-brand">New password</p><h1 className="text-3xl font-semibold tracking-tight">Secure your account</h1><p className="mt-2 max-w-xs text-sm leading-6 text-muted-foreground">Choose a strong password you haven&apos;t used before.</p></div>
        {success ? <div className="flex flex-col gap-4"><p className="rounded-xl border border-brand/30 bg-brand/10 p-4 text-sm text-brand" role="status">Your password has been updated successfully.</p><Button asChild className="h-12 rounded-xl bg-brand font-semibold text-brand-foreground hover:bg-brand/90"><Link href="/sign-in">Continue to sign in</Link></Button></div> : <form onSubmit={handleSubmit} className="flex flex-col gap-5">
          <div className="flex flex-col gap-2"><Label htmlFor="password" className="text-xs text-muted-foreground">New password</Label><div className="relative"><Input id="password" type={showPassword ? 'text' : 'password'} value={password} onChange={(event) => setPassword(event.target.value)} required minLength={8} autoComplete="new-password" className="h-12 rounded-xl border-border bg-card px-4 pr-12" placeholder="At least 8 characters" /><button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground" aria-label={showPassword ? 'Hide password' : 'Show password'}>{showPassword ? <EyeOff className="size-4" /> : <Eye className="size-4" />}</button></div></div>
          <div className="flex flex-col gap-2"><Label htmlFor="confirmation" className="text-xs text-muted-foreground">Confirm new password</Label><div className="relative"><Input id="confirmation" type={showConfirmation ? 'text' : 'password'} value={confirmation} onChange={(event) => setConfirmation(event.target.value)} required minLength={8} autoComplete="new-password" className="h-12 rounded-xl border-border bg-card px-4 pr-12" placeholder="Repeat your password" /><button type="button" onClick={() => setShowConfirmation(!showConfirmation)} className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground" aria-label={showConfirmation ? 'Hide confirmation password' : 'Show confirmation password'}>{showConfirmation ? <EyeOff className="size-4" /> : <Eye className="size-4" />}</button></div></div>
          {error && <p className="rounded-xl border border-destructive/30 bg-destructive/10 p-3 text-sm text-destructive" role="alert">{error}</p>}
          <Button type="submit" disabled={loading || !token} className="h-12 rounded-xl bg-brand font-semibold text-brand-foreground hover:bg-brand/90">{loading ? 'Updating password…' : 'Update password'}</Button>
        </form>}
      </div>
    </main>
  )
}

export default function ResetPasswordPage() {
  return (
    <Suspense fallback={<main className="mobile-shell min-h-svh" />}>
      <ResetPasswordForm />
    </Suspense>
  )
}
