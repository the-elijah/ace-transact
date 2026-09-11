import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Poppins } from 'next/font/google'
import { Navigation } from '@/components/navigation'
import { MobileNavigation } from '@/components/mobile-navigation'
import './globals.css'

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700', '800'],
  variable: '--font-poppins',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'AceTransact - P2P Crypto Trading Platform',
  description:
    'Secure peer-to-peer cryptocurrency trading with real-time DEX swapping and multi-tier admin controls',
  generator: 'v0.app',
  icons: {
    icon: [
      { url: '/icon-light-32x32.png', media: '(prefers-color-scheme: light)' },
      { url: '/icon-dark-32x32.png', media: '(prefers-color-scheme: dark)' },
      { url: '/icon.svg', type: 'image/svg+xml' },
    ],
    apple: '/apple-icon.png',
  },
}

export const viewport: Viewport = {
  colorScheme: 'dark',
  themeColor: [{ media: '(prefers-color-scheme: dark)', color: '#2a0d06' }],
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={poppins.variable}>
      <body className="antialiased">
        {/* Espresso canvas with soft terracotta light pools (reference art). */}
        <div className="ace-bg fixed inset-0 -z-20" aria-hidden />
        <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden" aria-hidden>
          <div
            className="ace-blob"
            style={{ width: 420, height: 420, top: '-6%', left: '-12%', background: '#a65335' }}
          />
          <div
            className="ace-blob"
            style={{ width: 380, height: 380, top: '18%', right: '-14%', background: '#8e442d' }}
          />
          <div
            className="ace-blob"
            style={{ width: 520, height: 520, bottom: '-18%', left: '22%', background: '#7a3422' }}
          />
        </div>

        <Navigation />

        {/* Content is inset on desktop to clear the vertical rail. */}
        <div className="pb-28 md:pb-10 md:pl-[5.5rem] lg:pl-[6.5rem]">{children}</div>

        <MobileNavigation />
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
