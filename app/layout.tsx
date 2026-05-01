import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Options Trading Academy',
  description: 'Learn complex options trading from covered calls to butterflies — 8 modules, interactive P&L simulators, and quizzes.',
  keywords: ['options trading', 'covered calls', 'iron condor', 'vertical spreads', 'options education'],
  openGraph: {
    title: 'Options Trading Academy',
    description: 'Interactive options trading education — 8 modules from verticals to butterflies.',
    type: 'website',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
