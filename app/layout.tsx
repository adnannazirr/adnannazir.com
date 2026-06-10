import type { Metadata } from 'next'
import { DM_Sans, JetBrains_Mono } from 'next/font/google'
import '@/styles/globals.css'
import Script from 'next/script'

/* -------------------------------------------------------------------------
   Fonts — self-hosted subsets via next/font
   Body face: display: swap | Mono face: display: swap
   V1: Google Fonts; replace with self-hosted brand fonts in Week 6 §9.1 pass
   H1 preload + optional display configured per-page (see HomeBoot in Week 2)
   ------------------------------------------------------------------------- */
const dmSans = DM_Sans({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-body-loaded',
  weight: ['400', '500', '600', '700'],
})

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-mono-loaded',
  weight: ['400', '500'],
})

export const metadata: Metadata = {
  metadataBase: new URL('https://adnannazir.com'),
  title: {
    template: '%s — Adnan Nazir',
    default: 'Adnan Nazir — Wix Legend Partner & Advanced Velo Developer',
  },
  description:
    'Adnan Nazir. Ten years building on Wix — from the stack up. Legend Partner. Velo developer. The work, traced.',
  openGraph: {
    type: 'website',
    locale: 'en_GB',
    url: 'https://adnannazir.com',
    siteName: 'Adnan Nazir',
  },
  twitter: {
    card: 'summary_large_image',
  },
  robots: {
    index: true,
    follow: true,
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${dmSans.variable} ${jetbrainsMono.variable}`}>
      <head>
        {/* Plausible analytics — cookieless, no consent wall required */}
        <Script
          defer
          data-domain="adnannazir.com"
          src="https://plausible.io/js/script.js"
          strategy="afterInteractive"
        />
      </head>
      <body>{children}</body>
    </html>
  )
}
