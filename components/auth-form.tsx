'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { authClient } from '@/lib/auth-client'
import { AceCard, Field, PillButton } from '@/components/ace-ui'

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
    <div className="flex min-h-[calc(100vh-var(--ace-topbar-h))] w-full items-center justify-center px-4 py-10">
      <div className="w-full max-w-md">
        <div className="mb-7 text-center">
          <span className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-gradient-to-br from-[#c47c54] to-[#8a4a2a] text-3xl">
            ⚡
          </span>
          <h1 className="ace-display mt-5">{isSignUp ? 'Create Account' : 'Welcome Back'}</h1>
          <p className="ace-on-dark-soft mt-2 text-sm">
            {isSignUp ? 'Join AceTransact and start trading crypto' : 'Sign in to your account to continue'}
          </p>
        </div>

        <AceCard className="p-6">
          <form onSubmit={handleSubmit} className="space-y-4">
            {isSignUp && (
              <Field label="Full name">
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                  autoComplete="name"
                  placeholder="Andrew Amideo"
                  className="ace-field"
                />
              </Field>
            )}
            <Field label="Email">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                autoComplete="email"
                placeholder="you@example.com"
                className="ace-field"
              />
            </Field>
            <Field label="Password">
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                minLength={8}
                autoComplete={isSignUp ? 'new-password' : 'current-password'}
                placeholder="••••••••"
                className="ace-field"
              />
            </Field>

            {error && (
              <p className="rounded-[18px] bg-[#f6dcd5] px-4 py-3 text-sm font-semibold text-[#8d3320]" role="alert">
                {error}
              </p>
            )}

            <PillButton type="submit" disabled={loading} className="w-full">
              {loading ? 'Please wait...' : isSignUp ? 'Create Account' : 'Sign In'}
            </PillButton>
          </form>

          <p className="mt-6 text-center text-sm text-[#7a675c]">
            {isSignUp ? 'Already have an account? ' : "Don't have an account? "}
            <Link href={isSignUp ? '/sign-in' : '/sign-up'} className="font-semibold text-[#6f5541] hover:underline">
              {isSignUp ? 'Sign in' : 'Sign up'}
            </Link>
          </p>
        </AceCard>
      </div>
    </div>
  )
}
