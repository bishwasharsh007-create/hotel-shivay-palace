import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import type { ReactElement } from 'react'
import {
  ArrowRight,
  Bike,
  Check,
  CheckCircle2,
  FileText,
  Footprints,
  Leaf,
  MapPin,
  MessageCircle,
  ShieldCheck,
  Sparkles,
} from 'lucide-react'
import { FaqSection } from '@/components/FaqSection'
import { Footer } from '@/components/Footer'
import { Header } from '@/components/Header'
import { JsonLd } from '@/components/JsonLd'
import { TrackedLink } from '@/components/TrackedLink'
import {
  LANDMARKS,
  PACKAGES_FAQS,
  PACKAGE_TERMS,
  STAY_PACKAGES,
  hotelData,
} from '@/data/hotel'
import { buildPageMetadata } from '@/lib/metadata'
import { buildPackagesPageSchema } from '@/lib/schema'

const PAGE_PATH = '/packages'
const PAGE_TITLE = 'Rishikesh Couple Packages With Scooty | Hotel Shivay Palace'
const PAGE_DESCRIPTION =
  'Book 2N, 3N & 4N Rishikesh couple packages near Janki Setu from ₹8,499/couple. Includes AC room, 100% Pure Veg breakfast & dinner, rented scooty & Wi-Fi.'

export const metadata: Metadata = buildPageMetadata({
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  path: PAGE_PATH,
  ogTitle: PAGE_TITLE,
  ogDescription: PAGE_DESCRIPTION,
})

const walkingHighlightNames = new Set([
  'Janki Setu Parking',
  'Purnanand Ghat & Ashram',
  'Janki Setu',
  'Ved Niketan Ashram',
  'Vanprastha Ashram',
  'Parmarth Niketan Ashram (Ganga Aarti)',
  'Beatles Ashram',
  'Ram Jhula',
  'Gita Bhawan',
])

const scootyTrips = [
  {
    title: 'Waterfalls & Hill Lookouts',
    detail: 'Ride smoothly from our car-accessible Muni Ki Reti base toward local waterfalls and scenic foothill viewpoints around Rishikesh.',
  },
  {
    title: 'Riverside Cafes & Sunset Rides',
    detail: 'Explore cafes along both river corridors at your own schedule without waiting for shared autos, then return for evening Pure Veg dining.',
  },
  {
    title: 'Temples & Upper Rishikesh Heritage Stops',
    detail: 'Cover riverside temples and hilltop shrines on two wheels with included multi-day scooty access (fuel paid separately as per distance).',
  },
] as const

const crossLinks = [
  {
    title: 'Compare AC Room Categories',
    description: 'Review Standard, Deluxe, Premium, and Window room specs from ₹2,399/night.',
    href: '/rooms',
  },
  {
    title: '100% Pure Veg Rooftop Cafe',
    description: 'See included breakfast & dinner kitchen highlights open 7:00 AM–11:00 PM.',
    href: '/rooftop-cafe',
  },
  {
    title: 'Stay Near Janki Setu Guide',
    description: 'Check walking distances across Janki Setu to Parmarth Niketan & Swarg Ashram.',
    href: '/stay-near-janki-setu',
  },
  {
    title: 'Rishikesh Travel Guide',
    description: 'Read Janki Setu parking rules, Ganga Aarti timings & 2-day local itinerary.',
    href: '/rishikesh-travel-guide',
  },
] as const

const PackagesPage = (): ReactElement => {
  const schema = buildPackagesPageSchema({
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
  })

  const walkingLandmarks = LANDMARKS.filter((item) => walkingHighlightNames.has(item.name))
  const featuredHeroWhatsapp = STAY_PACKAGES[1].whatsappHref

  return (
    <div className="min-h-screen bg-surface flex flex-col">
      <JsonLd data={schema} />
      <Header />

      <main className="flex-1">
        <section className="bg-deep-indigo text-white pt-24 pb-14 md:pt-28 md:pb-16 px-5 md:px-6 border-b border-outline">
          <div className="max-w-7xl mx-auto">
            <nav aria-label="Breadcrumb" className="text-sm text-white/75 mb-4">
              <Link href="/" className="hover:text-accent-light transition-colors">
                Home
              </Link>
              <span className="mx-2">/</span>
              <span className="text-white">Couple Packages</span>
            </nav>

            <p className="font-label text-label-md text-accent-light uppercase tracking-widest mb-3">
              All-In Couple Getaways · Muni Ki Reti, Rishikesh
            </p>
            <h1 className="font-headline text-display-md-mobile md:text-display-lg text-white max-w-4xl leading-tight mb-5">
              Rishikesh Couple Packages With AC Stay, Pure Veg Meals &amp; Scooty
            </h1>
            <p className="font-body text-body-lg text-white/90 max-w-3xl leading-relaxed mb-8">
              Choose from three all-in Rishikesh couple packages at Hotel Shivay Palace (₹8,499
              for 2N/3D, ₹12,499 for 3N/4D, and ₹16,499 for 4N/5D per couple). Located in
              car-accessible Muni Ki Reti 220 m from Janki Setu Parking, each stay bundles an AC
              room, daily 100% Pure Veg breakfast and dinner, and a rented scooty for waterfalls,
              cafes, and temples.
            </p>

            <div className="flex flex-wrap gap-3 md:gap-4">
              <TrackedLink
                href={featuredHeroWhatsapp}
                target="_blank"
                rel="noopener noreferrer"
                eventName="whatsapp_click"
                eventParams={{ placement: 'packages_cta' }}
                className="btn-primary inline-flex items-center gap-2"
              >
                <MessageCircle className="w-5 h-5" aria-hidden="true" />
                <span>Book Package on WhatsApp</span>
              </TrackedLink>
              <Link
                href="#packages"
                className="btn-outline !text-white !border-white/30 hover:!bg-white/10 inline-flex items-center gap-2"
              >
                <span>Compare 3 Couple Packages</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>

        {/* Section 1: 3-Package Card Grid */}
        <section
          id="packages"
          className="py-section-sm md:py-section-lg px-5 md:px-6 bg-surface border-b border-outline scroll-mt-20"
        >
          <div className="max-w-7xl mx-auto flex flex-col gap-8 md:gap-10">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div className="max-w-2xl flex flex-col gap-2">
                <span className="font-label text-label-md text-pine uppercase tracking-widest">
                  Direct Couple Tariff Deals
                </span>
                <h2 className="font-headline text-display-md-mobile md:text-display-md text-primary text-balance">
                  Choose Your Rishikesh Couple Stay Package
                </h2>
                <p className="font-body text-body-lg text-muted">
                  Transparent couple pricing with AC Deluxe or Premium accommodation, daily Pure
                  Veg meals, and local scooty mobility. {PACKAGE_TERMS.taxesNote}
                </p>
              </div>
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-pine-soft text-pine font-label text-label-md self-start md:self-auto shrink-0">
                <Leaf className="w-4 h-4" aria-hidden="true" />
                <span>100% Pure Veg Breakfast &amp; Dinner Included</span>
              </span>
            </div>

            <div className="bg-surface-container border border-outline rounded-xl px-5 py-3.5 flex flex-wrap items-center justify-between gap-3">
              <p className="font-body text-body-md text-primary">
                <strong className="font-semibold">100% Flexible Planning:</strong> Every package can
                be customized for extra nights, room upgrades, cab transfers, Jain meals, or decor.
              </p>
              <span className="font-label text-label-md text-pine">
                Open any package below to customize
              </span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 md:gap-8 items-stretch">
              {STAY_PACKAGES.map((pkg) => (
                <article
                  key={pkg.slug}
                  className={`bg-surface-elevated rounded-2xl overflow-hidden flex flex-col justify-between h-full border ${
                    pkg.isPopular ? 'border-accent ring-1 ring-accent/30 shadow-md' : 'border-outline'
                  }`}
                >
                  <div>
                    <div className="relative h-56 overflow-hidden">
                      <Image
                        src={pkg.image}
                        alt={`${pkg.roomCategory} for ${pkg.title} at Hotel Shivay Palace Rishikesh`}
                        fill
                        sizes="(max-width: 1024px) 100vw, 33vw"
                        className="object-cover"
                      />
                      <div className="absolute top-4 left-4 right-4 flex items-center justify-between gap-2">
                        <span className="px-3 py-1 rounded-full bg-deep-indigo/90 text-white font-label text-label-md">
                          {pkg.durationLabel}
                        </span>
                        {pkg.isPopular && (
                          <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-accent text-on-accent font-label text-label-md shadow-sm">
                            <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>Bestselling</span>
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="p-6 flex flex-col gap-4">
                      <div>
                        <span className="font-label text-label-md text-pine uppercase tracking-wider">
                          {pkg.roomCategory} · {pkg.scootyDays} Days Scooty
                        </span>
                        <h3 className="font-headline text-headline-md text-primary mt-1">
                          {pkg.title}
                        </h3>
                      </div>

                      <div className="bg-surface-container rounded-xl p-4 border border-outline flex items-baseline justify-between gap-3 flex-wrap">
                        <div>
                          <div className="flex items-baseline gap-2">
                            <span className="font-headline text-display-md-mobile text-primary tabular-nums">
                              ₹{pkg.offerPriceDisplay}
                            </span>
                            <span className="font-body text-body-md text-muted">/ Couple</span>
                          </div>
                          <div className="font-body text-label-md text-muted mt-0.5">
                            Actual Value:{' '}
                            <span className="line-through tabular-nums">
                              ₹{pkg.actualValueDisplay}
                            </span>{' '}
                            · {PACKAGE_TERMS.taxesNote}
                          </div>
                        </div>
                        <span className="px-3 py-1 rounded-full bg-pine-soft text-pine font-label text-label-md shrink-0 tabular-nums">
                          Save ₹{pkg.savingsDisplay}
                        </span>
                      </div>

                      <ul className="space-y-2.5">
                        {pkg.inclusions.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-2.5 font-body text-body-md text-on-surface-elevated"
                          >
                            <Check
                              className="w-4 h-4 text-pine shrink-0 mt-1"
                              aria-hidden="true"
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <footer className="px-6 py-5 border-t border-outline bg-surface flex flex-col gap-2.5">
                    <TrackedLink
                      href={pkg.whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      eventName="whatsapp_click"
                      eventParams={{ placement: 'packages_card' }}
                      className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-accent text-on-accent hover:bg-accent-hover transition-colors duration-state-change font-label text-label-lg"
                    >
                      <MessageCircle className="w-4 h-4" aria-hidden="true" />
                      <span>Book on WhatsApp</span>
                    </TrackedLink>
                    <TrackedLink
                      href={`/contact?package=${pkg.slug}#booking`}
                      eventName="package_enquire_click"
                      eventParams={{
                        package_slug: pkg.slug,
                        source_page: PAGE_PATH,
                      }}
                      className="w-full inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full border border-outline bg-surface-elevated text-primary hover:border-primary transition-colors duration-state-change font-label text-label-lg"
                    >
                      <FileText className="w-4 h-4" aria-hidden="true" />
                      <span>Enquire via Form</span>
                    </TrackedLink>
                    {pkg.detailPath && (
                      <Link
                        href={pkg.detailPath}
                        className="w-full inline-flex items-center justify-center gap-1.5 pt-1 font-label text-label-md text-pine hover:text-primary transition-colors duration-state-change"
                      >
                        <span>View Itinerary &amp; Customize</span>
                        <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </Link>
                    )}
                  </footer>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Section 2: Side-by-Side Comparison HTML Table */}
        <section className="py-section-sm md:py-14 px-5 md:px-6 bg-surface-container border-b border-outline">
          <div className="max-w-7xl mx-auto flex flex-col gap-6">
            <div className="max-w-2xl">
              <span className="font-label text-label-md text-pine uppercase tracking-widest">
                Side-by-Side Breakdown
              </span>
              <h2 className="font-headline text-display-md-mobile md:text-display-md text-primary mt-1">
                Compare 2N, 3N &amp; 4N Couple Packages
              </h2>
            </div>

            <div className="overflow-x-auto rounded-2xl border border-outline bg-surface-elevated">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-deep-indigo text-white font-label text-label-md uppercase tracking-wider">
                    <th className="p-4">Package</th>
                    <th className="p-4">Nights</th>
                    <th className="p-4">Room Category</th>
                    <th className="p-4">Meals</th>
                    <th className="p-4">Rented Scooty</th>
                    <th className="p-4">Extras</th>
                    <th className="p-4">Offer Price</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-outline font-body text-body-md text-on-surface-elevated">
                  {STAY_PACKAGES.map((pkg) => (
                    <tr key={pkg.slug} className="hover:bg-surface transition-colors">
                      <td className="p-4">
                        <span className="font-title text-title-md text-primary block">
                          {pkg.title}
                        </span>
                        <span className="text-xs text-muted">{pkg.durationLabel}</span>
                      </td>
                      <td className="p-4 tabular-nums">{pkg.nights} Nights</td>
                      <td className="p-4">{pkg.roomCategory}</td>
                      <td className="p-4">2 Daily Pure Veg (Breakfast &amp; Dinner)</td>
                      <td className="p-4 tabular-nums">{pkg.scootyDays} Days (Fuel excluded)</td>
                      <td className="p-4 text-muted">{pkg.extrasSummary}</td>
                      <td className="p-4 whitespace-nowrap">
                        <span className="font-title text-title-md text-primary block tabular-nums">
                          ₹{pkg.offerPriceDisplay} / Couple
                        </span>
                        <span className="text-xs text-pine font-label tabular-nums">
                          Save ₹{pkg.savingsDisplay} (was ₹{pkg.actualValueDisplay})
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* Section 3: What's Included vs. Good-to-Know Terms */}
        <section className="py-section-sm md:py-14 px-5 md:px-6 bg-surface border-b border-outline">
          <div className="max-w-7xl mx-auto flex flex-col gap-8">
            <div className="max-w-2xl">
              <span className="font-label text-label-md text-pine uppercase tracking-widest">
                Transparent Terms &amp; Exclusions
              </span>
              <h2 className="font-headline text-display-md-mobile md:text-display-md text-primary mt-1">
                Package Inclusions, Scooty Rules &amp; Booking Terms
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-surface-elevated border border-outline rounded-2xl p-6 flex flex-col gap-4">
                <div className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-5 h-5 text-pine shrink-0" aria-hidden="true" />
                  <h3 className="font-headline text-headline-md text-primary">
                    What&apos;s Included in Every Couple Package
                  </h3>
                </div>
                <ul className="space-y-3 font-body text-body-md text-muted">
                  <li>
                    <strong className="text-primary">AC Room Stay:</strong> Deluxe Room (2N / 3N) or
                    Premium Room (4N) with attached bathroom, daily housekeeping &amp; 24/7 hot
                    water.
                  </li>
                  <li>
                    <strong className="text-primary">100% Pure Veg Dining:</strong>{' '}
                    {PACKAGE_TERMS.mealsNote}
                  </li>
                  <li>
                    <strong className="text-primary">Local Scooty Rental:</strong> 2, 3, or 4 days
                    scooty access included based on your chosen package duration.
                  </li>
                  <li>
                    <strong className="text-primary">Hospitality &amp; Wi-Fi:</strong> Welcome
                    drinks on arrival, high-speed Wi-Fi, 24-hour reception &amp; luggage storage.
                  </li>
                </ul>
              </div>

              <div className="bg-surface-elevated border border-outline rounded-2xl p-6 flex flex-col gap-4">
                <div className="flex items-center gap-2.5">
                  <ShieldCheck className="w-5 h-5 text-accent-hover shrink-0" aria-hidden="true" />
                  <h3 className="font-headline text-headline-md text-primary">
                    Good-to-Know Rules &amp; Check-In Policy
                  </h3>
                </div>
                <ul className="space-y-3 font-body text-body-md text-muted">
                  <li>
                    <strong className="text-primary">Scooty Fuel &amp; Licence:</strong>{' '}
                    {PACKAGE_TERMS.scootyRule}
                  </li>
                  <li>
                    <strong className="text-primary">Taxes &amp; Seasonal Availability:</strong>{' '}
                    {PACKAGE_TERMS.taxesNote} {PACKAGE_TERMS.seasonalNote}
                  </li>
                  <li>
                    <strong className="text-primary">Check-in / Check-out:</strong>{' '}
                    {hotelData.policies.checkInTime} check-in and {hotelData.policies.checkOutTime}{' '}
                    check-out. Valid original government photo ID is mandatory for both guests.
                  </li>
                  <li>
                    <strong className="text-primary">Cancellation:</strong> Free cancellation up to{' '}
                    {hotelData.policies.freeCancellationWindow}. Review our{' '}
                    <Link
                      href="/cancellation-policy"
                      className="text-primary font-semibold underline hover:text-accent"
                    >
                      Cancellation Policy
                    </Link>{' '}
                    and{' '}
                    <Link
                      href="/terms-and-conditions"
                      className="text-primary font-semibold underline hover:text-accent"
                    >
                      Terms &amp; Conditions
                    </Link>
                    .
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Section 4: Walking Landmarks & Scooty Day Trips */}
        <section className="py-section-sm md:py-14 px-5 md:px-6 bg-surface-container border-b border-outline">
          <div className="max-w-7xl mx-auto flex flex-col gap-8">
            <div className="max-w-3xl">
              <span className="font-label text-label-md text-pine uppercase tracking-widest">
                Explore Rishikesh On Foot &amp; Two Wheels
              </span>
              <h2 className="font-headline text-display-md-mobile md:text-display-md text-primary mt-1">
                Nearby Walking Landmarks &amp; Scooty Day Trips
              </h2>
              <p className="font-body text-body-lg text-muted mt-2">
                Walk across Janki Setu (450 m) for evening Ganga Aarti and ashrams, and use your
                included scooty for wider hill and waterfall rides.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              <div className="lg:col-span-7 bg-surface-elevated border border-outline rounded-2xl p-6 flex flex-col gap-4">
                <div className="flex items-center gap-2 text-pine font-label text-label-md uppercase tracking-wider">
                  <Footprints className="w-4 h-4" aria-hidden="true" />
                  <span>Verified Walking Distances From Hotel Shivay Palace</span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {walkingLandmarks.map((item) => (
                    <div
                      key={item.name}
                      className="bg-surface rounded-xl p-3.5 border border-outline flex flex-col gap-0.5"
                    >
                      <span className="font-title text-title-md text-primary">{item.name}</span>
                      <span className="font-label text-label-md text-pine tabular-nums">
                        {item.distance} · {item.time}
                      </span>
                      {item.note && <span className="text-xs text-muted">{item.note}</span>}
                    </div>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-5 bg-surface-elevated border border-outline rounded-2xl p-6 flex flex-col gap-4">
                <div className="flex items-center gap-2 text-accent-hover font-label text-label-md uppercase tracking-wider">
                  <Bike className="w-4 h-4" aria-hidden="true" />
                  <span>Included Scooty Exploration Ideas</span>
                </div>
                <div className="space-y-4">
                  {scootyTrips.map((trip) => (
                    <div key={trip.title} className="border-b border-outline pb-3 last:border-b-0 last:pb-0">
                      <h3 className="font-title text-title-md text-primary mb-1">{trip.title}</h3>
                      <p className="font-body text-body-md text-muted leading-relaxed">
                        {trip.detail}
                      </p>
                    </div>
                  ))}
                </div>
                <TrackedLink
                  href={hotelData.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  eventName="directions_click"
                  eventParams={{ source_page: PAGE_PATH }}
                  className="font-label text-label-md text-pine hover:text-primary inline-flex items-center gap-1.5 pt-1"
                >
                  <MapPin className="w-4 h-4" aria-hidden="true" />
                  <span>View Muni Ki Reti Location on Google Maps</span>
                </TrackedLink>
              </div>
            </div>
          </div>
        </section>

        <FaqSection
          kicker="Package FAQs"
          title="Couple Package & Scooty Booking FAQs"
          faqs={PACKAGES_FAQS}
          backgroundClassName="bg-surface border-b border-outline"
        />

        <section className="py-12 px-5 md:px-6 bg-surface-container">
          <div className="max-w-7xl mx-auto flex flex-col gap-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {crossLinks.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="bg-surface-elevated border border-outline rounded-xl p-5 hover:border-accent transition-colors flex flex-col justify-between gap-3"
                >
                  <div>
                    <h3 className="font-title text-title-md text-primary mb-1">{item.title}</h3>
                    <p className="font-body text-body-md text-muted">{item.description}</p>
                  </div>
                  <span className="font-label text-label-md text-pine inline-flex items-center gap-1">
                    <span>Explore</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}

export default PackagesPage
