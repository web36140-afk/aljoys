import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import FloatingButton from '@/components/FloatingButton'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' })

export const metadata: Metadata = {
  title: 'AL Joys Trading, Contracting & Services | Qatar',
  description: 'AL Joys Trading, Contracting & Services is a leading provider of comprehensive business solutions in Qatar. We offer Civil Construction, Manpower Supply, Facility Management, Real Estate, Recycling, Biomedical Trading, and more with excellence and professionalism.',
  keywords: 'AL Joys, trading, contracting, construction, Qatar, facility management, manpower supply, real estate, recycling, biomedical trading',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="overflow-x-hidden">
        <Header />
        <main className="min-h-screen overflow-x-hidden">
          {children}
        </main>
        <Footer />
        <FloatingButton />
      </body>
    </html>
  )
}

