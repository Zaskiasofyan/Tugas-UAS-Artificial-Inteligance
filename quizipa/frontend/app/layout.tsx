import type { Metadata } from 'next'
import { Inter, Poppins } from 'next/font/google'
import 'styles/globals.css'
import Providers from '@/lib/providers'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' })
const poppins = Poppins({ weight: ['400', '500', '600', '700'], subsets: ['latin'], variable: '--font-poppins' })

export const metadata: Metadata = {
  title: 'QUIZIPA - AI Chemistry Quiz Platform',
  description: 'Master the Periodic Table with AI-powered Chemistry Quizzes. Real-time feedback, sentiment analysis, and interactive learning.',
  keywords: 'chemistry, periodic table, quiz, AI, education, sentiment analysis',
  openGraph: {
    title: 'QUIZIPA',
    description: 'AI-Powered Chemistry Quiz Platform',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${inter.variable} ${poppins.variable}`}>
      <body className="bg-dark-bg text-white antialiased">
        <Providers>
          {children}
        </Providers>
      </body>
    </html>
  )
}
