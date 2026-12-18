import type { Metadata } from 'next'
import type { ReactElement } from 'react'
import { PackageDetailView } from '@/components/PackageDetailView'
import { STAY_PACKAGES } from '@/data/hotel'
import { buildPageMetadata } from '@/lib/metadata'

const PAGE_PATH = '/packages/3-days-2-nights-rishikesh-couple-package'
const PAGE_TITLE = '2N/3D Rishikesh Couple Package (₹8,499) | Shivay Palace'
const PAGE_DESCRIPTION =
  'Book our customizable 3 Days / 2 Nights Rishikesh couple package near Janki Setu at ₹8,499. Includes Deluxe AC room, 100% Pure Veg meals & 2-day scooty.'

export const metadata: Metadata = buildPageMetadata({
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  path: PAGE_PATH,
  ogTitle: PAGE_TITLE,
  ogDescription: PAGE_DESCRIPTION,
})

const packageData = STAY_PACKAGES.find((item) => item.slug === 'couple-2n-3d')!

const WeekendCouplePackagePage = (): ReactElement => {
  return (
    <PackageDetailView
      pkg={packageData}
      pagePath={PAGE_PATH}
      metaTitle={PAGE_TITLE}
      metaDescription={PAGE_DESCRIPTION}
      h1="3 Days / 2 Nights Rishikesh Couple Package — ₹8,499 / Couple"
      heroKicker="Weekend Couple Getaway · Muni Ki Reti, Rishikesh"
      answerCapsule="Designed for Friday-to-Sunday and short weekend escapes, our customizable 3 Days / 2 Nights Rishikesh couple package (₹8,499/couple, save ₹2,001) pairs a quiet AC Deluxe Room near Janki Setu Parking (220 m) with two daily 100% Pure Veg meals, welcome drinks, and 2 days of scooty travel."
      itineraryHeading="Suggested 3 Days / 2 Nights Weekend Couple Itinerary"
      customizerHeading="Customize Your 3D/2N Couple Package"
      faqKicker="2N / 3D Package FAQs"
      faqHeading="3D/2N Rishikesh Couple Package FAQs"
    />
  )
}

export default WeekendCouplePackagePage
