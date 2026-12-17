import type { Metadata } from 'next'
import type { ReactElement, ReactNode } from 'react'
import { GoogleAnalytics } from '@next/third-parties/google'
import { Cormorant_Garamond, Plus_Jakarta_Sans } from 'next/font/google'
import { MetaPixel } from '@/components/MetaPixel'
import { SITE_URL, hotelData } from '@/data/hotel'
import './globals.css'

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-jakarta',
  display: 'swap',
})

const cormorantGaramond = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-cormorant',
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: `${hotelData.name} | ${hotelData.shortTagline}`,
  description: hotelData.description,
  alternates: {
    canonical: '/',
  },
  robots: {
    index: true,
    follow: true,
  },
  verification: {
    google: 'mF6G-lUF5yb96ehgNeYvn7Q4NSGuwYcb8J5UM0ZOWCU',
  },
  icons: {
    icon: [
      { url: '/icon.png', type: 'image/png' },
      { url: '/favicon.ico', sizes: 'any' },
    ],
    apple: [{ url: '/apple-touch-icon.png', sizes: '180x180' }],
  },
  openGraph: {
    title: `${hotelData.name} | Boutique Hotel in Rishikesh`,
    description:
      'Three-star comfort with signature rooftop cafe experience in the heart of Rishikesh.',
    url: SITE_URL,
    siteName: hotelData.name,
    locale: 'en_IN',
    type: 'website',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: `${hotelData.name} - Boutique Hotel and Rooftop Cafe in Rishikesh`,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: `${hotelData.name} | Boutique Hotel in Rishikesh`,
    description:
      'Three-star comfort with signature rooftop cafe experience in the heart of Rishikesh.',
    images: ['/og-image.jpg'],
  },
}

interface RootLayoutProps {
  children: ReactNode
}

const RootLayout = ({ children }: RootLayoutProps): ReactElement => {
  const gaId = process.env.NEXT_PUBLIC_GA_ID?.trim()
  const metaPixelId = process.env.NEXT_PUBLIC_META_PIXEL_ID?.trim()

  return (
    <html
      lang="en"
      className={`${plusJakartaSans.variable} ${cormorantGaramond.variable} scroll-smooth`}
    >
      <body className="bg-surface text-on-surface font-body antialiased selection:bg-accent-soft selection:text-deep-indigo">
        {children}
        {gaId ? <GoogleAnalytics gaId={gaId} /> : null}
        {metaPixelId ? <MetaPixel pixelId={metaPixelId} /> : null}
      </body>
    </html>
  )
}

export default RootLayout
