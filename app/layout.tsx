import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Poppins } from 'next/font/google'
import { AceRail, Navigation } from '@/components/navigation'
import { MobileNavigation } from '@/components/mobile-navigation'
import './globals.css'

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-poppins',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'AceTransact - P2P Crypto Trading Platform',
  description: 'Secure peer-to-peer cryptocurrency trading with real-time DEX swapping and multi-tier admin controls',
  generator: 'v0.app',
  icons: {
    icon: [
      {
        url: '/icon-light-32x32.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/icon.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/apple-icon.png',
  },
}

export const viewport: Viewport = {
  colorScheme: 'light',
  themeColor: [{ media: '(prefers-color-scheme: light)', color: '#2a0d06' }],
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={poppins.variable}>
      <body className="ace-canvas antialiased">
        {/* Glass top bar + the reference's vertical navigation rail. */}
        <Navigation />
        <AceRail />
        <main className="ace-main">{children}</main>
        {/* Rounded glass tab bar, small screens only. */}
        <MobileNavigation />
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
