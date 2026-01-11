import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import CustomCursor from '@/components/CustomCursor'
import Preloader from '@/components/Preloader'
import BlobBackground from '@/components/BlobBackground'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Portfolio | Professional Portfolio Website',
  description: 'A modern, responsive portfolio website showcasing projects, skills, and experience.',
  keywords: ['portfolio', 'web developer', 'projects', 'skills', 'resume'],
  authors: [{ name: 'Your Name' }],
  openGraph: {
    title: 'Portfolio | Professional Portfolio Website',
    description: 'A modern, responsive portfolio website showcasing projects, skills, and experience.',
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
      <body className={inter.className}>
        <Preloader />
        <CustomCursor />
        <BlobBackground />
        {children}
      </body>
    </html>
  )
}