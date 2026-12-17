import type { Metadata } from 'next'
import { SITE_URL, hotelData } from '@/data/hotel'

export interface PageMetadataInput {
  title: string
  description: string
  path: string
  ogTitle?: string
  ogDescription?: string
}

export const defaultOgImage = {
  url: '/og-image.jpg',
  width: 1200,
  height: 630,
  alt: `${hotelData.name} - Boutique Hotel and Rooftop Cafe in Rishikesh`,
}

export const buildPageMetadata = ({
  title,
  description,
  path,
  ogTitle,
  ogDescription,
}: PageMetadataInput): Metadata => {
  const canonicalUrl = path === '/' ? SITE_URL : `${SITE_URL}${path}`
  const resolvedOgTitle = ogTitle ?? title
  const resolvedOgDescription = ogDescription ?? description

  return {
    title,
    description,
    alternates: {
      canonical: path,
    },
    openGraph: {
      title: resolvedOgTitle,
      description: resolvedOgDescription,
      url: canonicalUrl,
      siteName: hotelData.name,
      locale: 'en_IN',
      type: 'website',
      images: [defaultOgImage],
    },
    twitter: {
      card: 'summary_large_image',
      title: resolvedOgTitle,
      description: resolvedOgDescription,
      images: ['/og-image.jpg'],
    },
  }
}
