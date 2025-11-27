import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { ThemeProvider } from '@/lib/theme-context'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import SkipToContent from '@/components/layout/SkipToContent'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' })

export const metadata: Metadata = {
  title: {
    default: 'Indu Rao - Software Engineer',
    template: '%s | Indu Rao',
  },
  description:
    'Software Engineer with 4 years of experience building high-performance, SEO-friendly, accessible web experiences. Expertise in WordPress, Shopify, React, and modern web development.',
  keywords: [
    'Software Engineer',
    'Web Developer',
    'WordPress',
    'Shopify',
    'React',
    'Next.js',
    'JavaScript',
    'TypeScript',
    'Frontend',
    'Full Stack',
  ],
  authors: [{ name: 'Indu Rao' }],
  creator: 'Indu Rao',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://indurao.dev',
    siteName: 'Indu Rao - Software Engineer',
    title: 'Indu Rao - Software Engineer',
    description:
      'Software Engineer with 4 years of experience building high-performance, accessible web experiences.',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Indu Rao - Software Engineer',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Indu Rao - Software Engineer',
    description:
      'Software Engineer with 4 years of experience building high-performance, accessible web experiences.',
    images: ['/og-image.png'],
    creator: '@indurao',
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
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} font-sans antialiased`}>
        <ThemeProvider>
          <SkipToContent />
          <Navbar />
          <main id="main-content">{children}</main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  )
}
