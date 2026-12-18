import type { Metadata } from 'next'
import type { ReactElement } from 'react'
import { PackageDetailView } from '@/components/PackageDetailView'
import { STAY_PACKAGES } from '@/data/hotel'
import { buildPageMetadata } from '@/lib/metadata'

const PAGE_PATH = '/packages/4-days-3-nights-rishikesh-couple-package'
const PAGE_TITLE = '3N/4D Rishikesh Couple Package (₹12,499) | Shivay Palace'
const PAGE_DESCRIPTION =
  'Bestselling 4 Days / 3 Nights Rishikesh couple package at ₹12,499 near Janki Setu. Deluxe AC room, Pure Veg meals, evening tea, 3-day scooty & custom stays.'

export const metadata: Metadata = buildPageMetadata({
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  path: PAGE_PATH,
  ogTitle: PAGE_TITLE,
  ogDescription: PAGE_DESCRIPTION,
})

const packageData = STAY_PACKAGES.find((item) => item.slug === 'couple-3n-4d')!

const BestsellingCouplePackagePage = (): ReactElement => {
  return (
    <PackageDetailView
      pkg={packageData}
      pagePath={PAGE_PATH}
      metaTitle={PAGE_TITLE}
      metaDescription={PAGE_DESCRIPTION}
      h1="4 Days / 3 Nights Rishikesh Couple Package — ₹12,499 / Couple"
      heroKicker="Bestselling Explorer Package · Muni Ki Reti, Rishikesh"
      answerCapsule="Our bestselling 4 Days / 3 Nights Rishikesh couple package (₹12,499/couple, save ₹3,001) gives couples ample time for Ganga Aarti, Swarg Ashram walking, waterfalls, and relaxed sunset evenings at our 100% Pure Veg Rooftop Cafe—including an AC Deluxe Room, daily Pure Veg meals, evening tea & snack, and 3 days scooty rental."
      itineraryHeading="Suggested 4 Days / 3 Nights Rishikesh Couple Itinerary"
      customizerHeading="Customize Your 4D/3N Couple Package"
      faqKicker="3N / 4D Package FAQs"
      faqHeading="4D/3N Rishikesh Couple Package FAQs"
    />
  )
}

export default BestsellingCouplePackagePage
