import type { Metadata } from 'next'
import type { ReactElement } from 'react'
import { PackageDetailView } from '@/components/PackageDetailView'
import { STAY_PACKAGES } from '@/data/hotel'
import { buildPageMetadata } from '@/lib/metadata'

const PAGE_PATH = '/packages/5-days-4-nights-rishikesh-couple-package'
const PAGE_TITLE = '4N/5D Rishikesh Couple Package (₹16,499) | Shivay Palace'
const PAGE_DESCRIPTION =
  'Customizable 5 Days / 4 Nights Rishikesh couple package near Janki Setu at ₹16,499. Premium AC room, 100% Pure Veg meals, 4-day scooty & late check-out.'

export const metadata: Metadata = buildPageMetadata({
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  path: PAGE_PATH,
  ogTitle: PAGE_TITLE,
  ogDescription: PAGE_DESCRIPTION,
})

const packageData = STAY_PACKAGES.find((item) => item.slug === 'couple-4n-5d')!

const PremiumCoupleVacationPage = (): ReactElement => {
  return (
    <PackageDetailView
      pkg={packageData}
      pagePath={PAGE_PATH}
      metaTitle={PAGE_TITLE}
      metaDescription={PAGE_DESCRIPTION}
      h1="5 Days / 4 Nights Rishikesh Couple Vacation Package — ₹16,499 / Couple"
      heroKicker="Honeymoon & Slow-Travel Stay · Muni Ki Reti, Rishikesh"
      answerCapsule="Built for honeymooners and slow-travel couples, our customizable 5 Days / 4 Nights Rishikesh vacation package (₹16,499/couple, save ₹4,001) upgrades your stay to an AC Premium Room near Janki Setu Parking (220 m) with 2 daily 100% Pure Veg meals, 4-day rented scooty, evening tea, and Free Late Check-Out."
      itineraryHeading="Suggested 5 Days / 4 Nights Slow-Travel Couple Itinerary"
      customizerHeading="Customize Your 5D/4N Premium Couple Package"
      faqKicker="4N / 5D Package FAQs"
      faqHeading="5D/4N Rishikesh Couple Package FAQs"
      isPremiumBadge={true}
    />
  )
}

export default PremiumCoupleVacationPage
