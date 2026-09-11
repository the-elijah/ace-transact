'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { authClient } from '@/lib/auth-client'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card } from '@/components/ui/card'

export function AuthForm({ mode }: { mode: 'sign-in' | 'sign-up' }) {
  const router = useRouter()
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)

  const isSignUp = mode === 'sign-up'

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)
    setLoading(true)

    const { error } = isSignUp
      ? await authClient.signUp.email({ email, password, name })
      : await authClient.signIn.email({ email, password })

    setLoading(false)

    if (error) {
      setError(error.message ?? 'Something went wrong')
      return
    }

    router.push('/')
    router.refresh()
  }

  return (
    <main className="min-h-screen w-full bg-slate-950 md:flex md:items-center md:justify-center">
      {/* Mobile: Full screen, Desktop: Centered card */}
      <div className="flex min-h-screen flex-col items-center justify-center px-4 py-8 md:min-h-auto md:w-full md:max-w-sm">
        {/* Logo / Icon */}
        <div className="mb-8 mt-12 md:mb-6 md:mt-0">
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-linear-to-br from-emerald-400 to-emerald-500">
            <span className="text-3xl font-bold text-white">⚡</span>
          </div>
        </div>

        {/* Heading */}
        <div className="mb-8 text-center md:mb-6">
          <h1 className="text-3xl font-bold tracking-tight text-white md:text-2xl">
            {isSignUp ? 'Create Account' : 'Welcome Back'}
          </h1>
          <p className="mt-3 text-base text-slate-400 md:mt-2 md:text-sm">
            {isSignUp
              ? 'Join AceTransact and start trading crypto'
              : 'Sign in to your account to continue'}
          </p>
        </div>

        {/* Form Card - Desktop only */}
        <Card className="hidden w-full rounded-3xl border-slate-800 bg-slate-900/50 p-6 backdrop-blur md:block">
          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            {isSignUp && (
              <div className="flex flex-col gap-2">
                <Label htmlFor="name">Full Name</Label>
                <Input
                  id="name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                  autoComplete="name"
                  className="rounded-xl"
                />
              </div>
            )}
            <div className="flex flex-col gap-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                autoComplete="email"
                className="rounded-xl"
              />
            </div>
            <div className="flex flex-col gap-2">
              <Label htmlFor="password">Password</Label>
              <Input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                minLength={8}
                autoComplete={isSignUp ? 'new-password' : 'current-password'}
                className="rounded-xl"
              />
            </div>

            {error && (
              <p className="text-sm text-destructive" role="alert">
                {error}
              </p>
            )}

            <Button type="submit" disabled={loading} className="mt-2 h-12 w-full rounded-full bg-emerald-500 text-base font-semibold hover:bg-emerald-600">
              {loading
                ? 'Please wait...'
                : isSignUp
                  ? 'Create Account'
                  : 'Sign In'}
            </Button>
          </form>

          <p className="mt-6 text-center text-sm text-slate-400">
            {isSignUp ? 'Already have an account? ' : "Don't have an account? "}
            <Link
              href={isSignUp ? '/sign-in' : '/sign-up'}
              className="font-medium text-emerald-400 hover:text-emerald-300"
            >
              {isSignUp ? 'Sign in' : 'Sign up'}
            </Link>
          </p>
        </Card>

        {/* Form - Mobile only */}
        <form onSubmit={handleSubmit} className="w-full md:hidden">
          {isSignUp && (
            <div className="mb-6 flex flex-col gap-2">
              <Label htmlFor="name" className="text-base font-semibold text-white">
                Full Name
              </Label>
              <Input
                id="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                autoComplete="name"
                className="h-14 rounded-2xl bg-slate-800/50 border-slate-700 text-base"
                placeholder="Andrew Amideo"
              />
            </div>
          )}
          <div className="mb-6 flex flex-col gap-2">
            <Label htmlFor="email" className="text-base font-semibold text-white">
              Email
            </Label>
            <Input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              autoComplete="email"
              className="h-14 rounded-2xl bg-slate-800/50 border-slate-700 text-base"
              placeholder="you@example.com"
            />
          </div>
          <div className="mb-8 flex flex-col gap-2">
            <Label htmlFor="password" className="text-base font-semibold text-white">
              Password
            </Label>
            <Input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              minLength={8}
              autoComplete={isSignUp ? 'new-password' : 'current-password'}
              className="h-14 rounded-2xl bg-slate-800/50 border-slate-700 text-base"
              placeholder="••••••••"
            />
          </div>

          {error && (
            <p className="mb-6 text-center text-sm text-red-400" role="alert">
              {error}
            </p>
          )}

          <Button
            type="submit"
            disabled={loading}
            className="mb-4 h-14 w-full rounded-full bg-emerald-500 text-lg font-semibold text-white hover:bg-emerald-600"
          >
            {loading
              ? 'Please wait...'
              : isSignUp
                ? 'Create Account'
                : 'Sign In'}
          </Button>

          <Button
            type="button"
            variant="outline"
            className="h-14 w-full rounded-full border-slate-700 text-base font-semibold text-slate-300"
          >
            {isSignUp ? 'Sign in instead' : 'Create account'}
          </Button>
        </form>

        {/* Mobile Footer Link */}
        <div className="mt-8 text-center md:hidden">
          <p className="text-sm text-slate-400">
            {isSignUp ? 'Already have an account? ' : "Don't have an account? "}
            <Link
              href={isSignUp ? '/sign-in' : '/sign-up'}
              className="font-semibold text-emerald-400"
            >
              {isSignUp ? 'Sign in' : 'Sign up'}
            </Link>
          </p>
        </div>
      </div>
    </main>
  )
}
