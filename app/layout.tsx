import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { PenyediaRootLayout } from '@/komponen/penyedia/penyedia-root-layout'

const inter = Inter({ 
  subsets: ['latin'],
  variable: '--font-sans'
})

export const metadata: Metadata = {
  title: 'UNP Chat - Media Sosial Universitas Negeri Padang',
  description: 'Platform media sosial khusus untuk civitas akademika Universitas Negeri Padang. Terhubung, berbagi, dan berkolaborasi dengan mudah.',
  keywords: 'UNP, Universitas Negeri Padang, media sosial, mahasiswa, dosen, chat',
  authors: [{ name: 'Tim Pengembang UNP' }],
  creator: 'Universitas Negeri Padang',
  publisher: 'Universitas Negeri Padang',
  applicationName: 'UNP Chat',
  generator: 'Next.js',
  referrer: 'origin-when-cross-origin',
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
  manifest: '/manifest.json',
  icons: {
    icon: '/favicon.ico',
    shortcut: '/favicon-16x16.png',
    apple: '/apple-touch-icon.png',
  },
  viewport: 'width=device-width, initial-scale=1, shrink-to-fit=no',
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#2563eb' },
    { media: '(prefers-color-scheme: dark)', color: '#1d4ed8' }
  ],
  openGraph: {
    type: 'website',
    locale: 'id_ID',
    url: 'https://chat.unp.ac.id',
    siteName: 'UNP Chat',
    title: 'UNP Chat - Media Sosial Universitas Negeri Padang',
    description: 'Platform media sosial khusus untuk civitas akademika Universitas Negeri Padang',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'UNP Chat',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'UNP Chat - Media Sosial Universitas Negeri Padang',
    description: 'Platform media sosial khusus untuk civitas akademika Universitas Negeri Padang',
    images: ['/og-image.png'],
    creator: '@unp_official',
  },
}

interface PropsRootLayout {
  children: React.ReactNode
}

export default function RootLayout({ children }: PropsRootLayout) {
  return (
    <html lang="id" suppressHydrationWarning>
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body 
        className={`${inter.variable} font-sans antialiased min-h-screen bg-background`}
        suppressHydrationWarning
      >
        {/* Skip link untuk aksesibilitas */}
        <a 
          href="#konten-utama"
          className="skip-link sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:bg-unp-biru-600 focus:text-white focus:rounded-md focus:no-underline"
        >
          Lewati ke konten utama
        </a>
        
        <PenyediaRootLayout>
          {children}
        </PenyediaRootLayout>
      </body>
    </html>
  )
}