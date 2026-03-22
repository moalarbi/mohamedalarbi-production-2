import type { Metadata, Viewport } from 'next'
import './globals.css'
import { OrganizationSchema, WebSiteSchema } from '@/components/StructuredData'

export const metadata: Metadata = {
  metadataBase: new URL('https://mohamedalarbi.com'),
  title: {
    default: 'محمد العربي | دليلك الشامل للتجارة الإلكترونية في السعودية',
    template: '%s | محمد العربي',
  },
  description: 'تعلم التجارة الإلكترونية خطوة بخطوة، واكتشف أفضل الاستراتيجيات لبناء متجر ناجح وزيادة المبيعات في السعودية.',
  keywords: [
    'التجارة الإلكترونية',
    'متجر إلكتروني',
    'سلة',
    'التسويق الإلكتروني',
    'زيادة المبيعات',
    'السعودية',
    ' Mohamed Alarbi',
    'تعلم التجارة الإلكترونية',
    'بناء متجر',
    'استشارات تجارة إلكترونية',
  ],
  authors: [{ name: 'محمد العربي' }],
  creator: 'محمد العربي',
  publisher: 'محمد العربي',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    type: 'website',
    locale: 'ar_SA',
    url: 'https://mohamedalarbi.com',
    siteName: 'محمد العربي - التجارة الإلكترونية',
    title: 'محمد العربي | دليلك الشامل للتجارة الإلكترونية في السعودية',
    description: 'تعلم التجارة الإلكترونية خطوة بخطوة، واكتشف أفضل الاستراتيجيات لبناء متجر ناجح وزيادة المبيعات.',
    images: [
      {
        url: '/images/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'محمد العربي - خبير التجارة الإلكترونية',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'محمد العربي | دليلك الشامل للتجارة الإلكترونية',
    description: 'تعلم التجارة الإلكترونية خطوة بخطوة، واكتشف أفضل الاستراتيجيات لبناء متجر ناجح.',
    images: ['/images/og-image.jpg'],
    creator: '@mohamedalarbi',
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
  alternates: {
    canonical: '/',
    languages: {
      'ar-SA': '/',
    },
  },
  category: 'business',
}

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#ffffff' },
    { media: '(prefers-color-scheme: dark)', color: '#052e16' },
  ],
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="ar" dir="rtl" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <link rel="manifest" href="/manifest.json" />
        <OrganizationSchema />
        <WebSiteSchema />
      </head>
      <body className="min-h-screen bg-background font-sans antialiased">
        {children}
      </body>
    </html>
  )
}
