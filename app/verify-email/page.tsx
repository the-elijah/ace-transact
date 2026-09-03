'use client'

import { Suspense, useEffect, useState } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { CheckCircle2, AlertCircle, Loader2 } from 'lucide-react'

function VerifyEmailContent() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const [status, setStatus] = useState<'loading' | 'success' | 'error'>('loading')
  const [message, setMessage] = useState('')

  useEffect(() => {
    const verifyEmail = async () => {
      try {
        const token = searchParams.get('token')

        if (!token) {
          setStatus('error')
          setMessage('Invalid or missing verification token.')
          return
        }

        // Call the verification endpoint
        const response = await fetch('/api/auth/verify-email', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ token }),
        })

        if (response.ok) {
          setStatus('success')
          setMessage('Email verified successfully! Redirecting...')
          setTimeout(() => {
            router.push('/dashboard')
          }, 2000)
        } else {
          const data = await response.json()
          setStatus('error')
          setMessage(data.message || 'Failed to verify email. Token may have expired.')
        }
      } catch (error) {
        setStatus('error')
        setMessage('An error occurred while verifying your email.')
        console.error(error)
      }
    }

    verifyEmail()
  }, [searchParams, router])

  return (
    <Card className="w-full max-w-md rounded-3xl border-slate-800 bg-slate-900/50 p-8 backdrop-blur">
      {status === 'loading' && (
        <>
          <div className="mb-6 flex justify-center">
            <Loader2 className="h-12 w-12 animate-spin text-emerald-400" />
          </div>
          <h1 className="text-center text-2xl font-bold text-white">Verifying Email</h1>
          <p className="mt-3 text-center text-slate-400">
            Please wait while we verify your email address...
          </p>
        </>
      )}

      {status === 'success' && (
        <>
          <div className="mb-6 flex justify-center">
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-emerald-500/20">
              <CheckCircle2 className="h-10 w-10 text-emerald-400" />
            </div>
          </div>
          <h1 className="text-center text-2xl font-bold text-white">Email Verified!</h1>
          <p className="mt-3 text-center text-slate-400">
            {message}
          </p>
        </>
      )}

      {status === 'error' && (
        <>
          <div className="mb-6 flex justify-center">
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-red-500/20">
              <AlertCircle className="h-10 w-10 text-red-400" />
            </div>
          </div>
          <h1 className="text-center text-2xl font-bold text-white">Verification Failed</h1>
          <p className="mt-3 text-center text-slate-400">
            {message}
          </p>
          <Button
            onClick={() => router.push('/sign-up')}
            className="mt-6 w-full rounded-full bg-emerald-500 font-semibold text-white hover:bg-emerald-600"
          >
            Back to Sign Up
          </Button>
        </>
      )}
    </Card>
  )
}

export default function VerifyEmailPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-950 px-4 py-8">
      <Suspense
        fallback={
          <Card className="w-full max-w-md rounded-3xl border-slate-800 bg-slate-900/50 p-8 backdrop-blur">
            <div className="mb-6 flex justify-center">
              <Loader2 className="h-12 w-12 animate-spin text-emerald-400" />
            </div>
            <h1 className="text-center text-2xl font-bold text-white">Verifying Email</h1>
            <p className="mt-3 text-center text-slate-400">
              Please wait while we verify your email address...
            </p>
          </Card>
        }
      >
        <VerifyEmailContent />
      </Suspense>
    </main>
  )
}
