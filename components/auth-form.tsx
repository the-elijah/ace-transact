'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { ArrowLeft, Eye, EyeOff, LockKeyhole, Wallet } from 'lucide-react'
import { authClient } from '@/lib/auth-client'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'

export function AuthForm({ mode }: { mode: 'sign-in' | 'sign-up' }) {
  const router = useRouter()
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)
  const isSignUp = mode === 'sign-up'

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)
    setLoading(true)
    try {
      const result = isSignUp ? await authClient.signUp.email({ email, password, name }) : await authClient.signIn.email({ email, password })
      if ((result as any)?.error) {
        const errorObj = (result as any).error
        setError(typeof errorObj === 'object' && errorObj.message ? errorObj.message : String(errorObj))
        setLoading(false)
        return
      }
      setLoading(false)
      router.push('/')
      router.refresh()
    } catch (err) {
      setLoading(false)
      setError(err instanceof Error ? err.message : 'An unexpected error occurred')
    }
  }

  return (
    <main className="mobile-shell flex min-h-svh flex-col px-5 pb-8 pt-8">
      <div className="mb-16 flex items-center justify-between">
        <Link href="/" aria-label="Back to home" className="flex size-9 items-center justify-center rounded-full bg-card text-muted-foreground"><ArrowLeft className="size-4" /></Link>
        <div className="flex items-center gap-2 text-sm font-semibold"><span className="flex size-8 items-center justify-center rounded-xl bg-brand text-brand-foreground"><Wallet className="size-4" /></span>AceTransact</div>
        <span className="size-9" />
      </div>
      <div className="flex-1">
        <div className="mb-8"><p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-brand">Secure wallet</p><h1 className="text-3xl font-semibold tracking-tight">{isSignUp ? 'Start your journey' : 'Welcome back'}</h1><p className="mt-2 max-w-xs text-sm leading-6 text-muted-foreground">{isSignUp ? 'Create your account and take control of your digital assets.' : 'Sign in to manage your portfolio and trade with confidence.'}</p></div>
        <form onSubmit={handleSubmit} className="flex flex-col gap-5">
          {isSignUp && <div className="flex flex-col gap-2"><Label htmlFor="name" className="text-xs text-muted-foreground">Full name</Label><Input id="name" value={name} onChange={(e) => setName(e.target.value)} required autoComplete="name" className="h-12 rounded-xl border-border bg-card px-4" placeholder="Andrew Ainsley" /></div>}
          <div className="flex flex-col gap-2"><Label htmlFor="email" className="text-xs text-muted-foreground">Email address</Label><Input id="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required autoComplete="email" className="h-12 rounded-xl border-border bg-card px-4" placeholder="you@example.com" /></div>
          <div className="flex flex-col gap-2"><Label htmlFor="password" className="text-xs text-muted-foreground">Password</Label><div className="relative"><Input id="password" type={showPassword ? 'text' : 'password'} value={password} onChange={(e) => setPassword(e.target.value)} required minLength={8} autoComplete={isSignUp ? 'new-password' : 'current-password'} className="h-12 rounded-xl border-border bg-card px-4 pr-12" placeholder="At least 8 characters" /><button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground" aria-label={showPassword ? 'Hide password' : 'Show password'}>{showPassword ? <EyeOff className="size-4" /> : <Eye className="size-4" />}</button></div></div>
          {!isSignUp && <div className="flex justify-end"><Link href="/forgot-password" className="text-xs font-medium text-brand">Forgot password?</Link></div>}
          {error && <p className="rounded-xl border border-destructive/30 bg-destructive/10 p-3 text-sm text-destructive" role="alert">{error}</p>}
          <Button type="submit" disabled={loading} className="h-12 rounded-xl bg-brand font-semibold text-brand-foreground hover:bg-brand/90">{loading ? 'Please wait…' : isSignUp ? 'Create account' : 'Sign in'}</Button>
        </form>
        <div className="mt-8 flex items-center justify-center gap-2 text-sm text-muted-foreground"><LockKeyhole className="size-3.5" /> End-to-end account security</div>
      </div>
      <p className="pt-8 text-center text-sm text-muted-foreground">{isSignUp ? 'Already have an account? ' : "Don't have an account? "}<Link href={isSignUp ? '/sign-in' : '/sign-up'} className="font-semibold text-brand">{isSignUp ? 'Sign in' : 'Sign up'}</Link></p>
    </main>
  )
}
