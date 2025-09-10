import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'PANAS Stable Token Platform',
  description: 'The first stable token platform supporting both Solana and Algorand blockchains. Buy, sell, and manage your stable tokens with ease.',
  keywords: [
    'stable token',
    'solana',
    'algorand',
    'blockchain',
    'cryptocurrency',
    'defi',
    'panas',
    'web3'
  ],
  authors: [{ name: 'Panacea Icono S.A.' }],
  creator: 'Panacea Icono S.A.',
  publisher: 'Panacea Icono S.A.',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL(process.env.NEXT_PUBLIC_APP_URL || 'https://panas.app'),
  openGraph: {
    title: 'PANAS Stable Token Platform',
    description: 'The first stable token platform supporting both Solana and Algorand blockchains.',
    url: 'https://panas.app',
    siteName: 'PANAS Stable Token Platform',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'PANAS Stable Token Platform',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'PANAS Stable Token Platform',
    description: 'The first stable token platform supporting both Solana and Algorand blockchains.',
    images: ['/og-image.png'],
    creator: '@panas_token',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    google: 'your-google-verification-code',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="h-full">
      <body className={`${inter.className} h-full antialiased`}>
        <div id="root" className="h-full">
          {children}
        </div>
      </body>
    </html>
  )
}