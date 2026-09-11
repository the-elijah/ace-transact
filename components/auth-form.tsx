'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { authClient } from '@/lib/auth-client'
import { PillButton } from '@/components/ace-ui'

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
    <main className="mx-auto flex min-h-[80vh] max-w-md flex-col justify-center px-5 py-10">
      {/* Wordmark */}
      <div className="mb-8 flex flex-col items-center text-center">
        <span
          className="flex h-16 w-16 items-center justify-center rounded-full text-2xl font-extrabold"
          style={{
            background: 'linear-gradient(145deg, #8c6f58 0%, #6f5541 100%)',
            color: '#fff7f0',
            boxShadow: '0 18px 30px -14px rgba(20,6,2,.85)',
          }}
        >
          A
        </span>
        <h1 className="ace-section-title mt-5 text-[1.85rem] leading-tight">
          {isSignUp ? 'Create account' : 'Welcome back'}
        </h1>
        <p className="ace-on-dark-soft mt-2 text-sm">
          {isSignUp
            ? 'Join AceTransact and start trading crypto'
            : 'Sign in to your account to continue'}
        </p>
      </div>

      <div className="ace-card p-6 sm:p-7">
        <form onSubmit={handleSubmit} className="flex flex-col gap-5">
          {isSignUp && (
            <label className="block">
              <span className="mb-2 block text-xs font-semibold uppercase tracking-wide text-[#7a675c]">
                Full name
              </span>
              <input
                id="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                autoComplete="name"
                placeholder="Andrew Amideo"
                className="w-full rounded-2xl border-0 bg-[#faf2ea] px-4 py-3.5 text-[0.95rem] text-[#1c1310] outline-none placeholder:text-[#b3a397] focus:ring-2 focus:ring-[#8c6f58]/40"
              />
            </label>
          )}

          <label className="block">
            <span className="mb-2 block text-xs font-semibold uppercase tracking-wide text-[#7a675c]">
              Email
            </span>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              autoComplete="email"
              placeholder="you@example.com"
              className="w-full rounded-2xl border-0 bg-[#faf2ea] px-4 py-3.5 text-[0.95rem] text-[#1c1310] outline-none placeholder:text-[#b3a397] focus:ring-2 focus:ring-[#8c6f58]/40"
            />
          </label>

          <label className="block">
            <span className="mb-2 block text-xs font-semibold uppercase tracking-wide text-[#7a675c]">
              Password
            </span>
            <input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              minLength={8}
              autoComplete={isSignUp ? 'new-password' : 'current-password'}
              placeholder="••••••••"
              className="w-full rounded-2xl border-0 bg-[#faf2ea] px-4 py-3.5 text-[0.95rem] text-[#1c1310] outline-none placeholder:text-[#b3a397] focus:ring-2 focus:ring-[#8c6f58]/40"
            />
          </label>

          {error && (
            <p className="text-sm font-medium text-[#b3452f]" role="alert">
              {error}
            </p>
          )}

          <PillButton type="submit" disabled={loading} className="h-12 w-full disabled:opacity-60">
            {loading ? 'Please wait…' : isSignUp ? 'Create account' : 'Sign in'}
          </PillButton>
        </form>

        <p className="mt-6 text-center text-sm text-[#7a675c]">
          {isSignUp ? 'Already have an account? ' : "Don't have an account? "}
          <Link
            href={isSignUp ? '/sign-in' : '/sign-up'}
            className="font-semibold text-[#6f5541] hover:text-[#1c1310]"
          >
            {isSignUp ? 'Sign in' : 'Sign up'}
          </Link>
        </p>
      </div>
    </main>
  )
}
