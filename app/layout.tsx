import './globals.css'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Nimopa - Institutional-Grade Asset Tokenization Infrastructure',
  description: 'Deploy compliant, market-ready tokenized assets in under 5 minutes. The only end-to-end platform combining smart contracts, compliance, payments, custody, and marketplace liquidity.',
  keywords: 'asset tokenization, RWA, real world assets, blockchain, smart contracts, compliance, DeFi',
  openGraph: {
    title: 'Nimopa - Asset Tokenization Made Simple',
    description: 'Deploy tokenized assets in 5 minutes. £5,000 setup. 90% cost reduction.',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
