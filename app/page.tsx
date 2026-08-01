'use client'

import { redirect } from 'next/navigation'
import { useEffect, useState } from 'react'
import { auth } from '@/lib/auth'
import { headers } from 'next/headers'

export default function HomePage() {
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const checkAuth = async () => {
      try {
        const headersList = await headers()
        const session = await auth.api.getSession({ headers: headersList })
        if (session?.user) {
          redirect('/dashboard')
        } else {
          redirect('/sign-in')
        }
      } catch (error) {
        console.error('Auth check failed:', error)
        redirect('/sign-in')
      }
    }

    checkAuth()
  }, [])

  return (
    <main className="flex items-center justify-center min-h-screen bg-slate-950">
      <div className="text-center">
        <div className="animate-spin inline-block w-8 h-8 border-4 border-slate-700 border-t-emerald-400 rounded-full mb-4" />
        <p className="text-slate-400">Loading...</p>
      </div>
    </main>
  )
}
