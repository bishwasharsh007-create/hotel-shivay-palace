import Image from 'next/image'
import Link from 'next/link'
import type { ReactElement } from 'react'
import {
  ArrowRight,
  CalendarDays,
  Check,
  CheckCircle2,
  MessageCircle,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
} from 'lucide-react'
import { FaqSection } from '@/components/FaqSection'
import { Footer } from '@/components/Footer'
import { Header } from '@/components/Header'
import { JsonLd } from '@/components/JsonLd'
import { PackageCustomizer } from '@/components/PackageCustomizer'
import { TrackedLink } from '@/components/TrackedLink'
import { PACKAGE_TERMS, STAY_PACKAGES, hotelData, type PackageItem } from '@/data/hotel'
import { buildPackageDetailPageSchema } from '@/lib/schema'

export interface PackageDetailViewProps {
  pkg: PackageItem
  pagePath: string
  metaTitle: string
  metaDescription: string
  h1: string
  heroKicker: string
  answerCapsule: string
  itineraryHeading: string
  customizerHeading: string
  faqKicker: string
  faqHeading: string
  isPremiumBadge?: boolean
}

const packageDetailCrossLinks = [
  {
    title: 'Compare All 3 Couple Packages',
    description: 'View 2N/3D, 3N/4D & 4N/5D packages side by side from ₹8,499/couple.',
    href: '/packages',
  },
  {
    title: 'AC Rooms & Nightly Tariffs',
    description: 'Explore Standard, Deluxe, Premium & Window room specifications.',
    href: '/rooms',
  },
  {
    title: '100% Pure Veg Rooftop Cafe',
    description: 'See included breakfast & dinner dining highlights open 7:00 AM–11:00 PM.',
    href: '/rooftop-cafe',
  },
  {
    title: 'Rishikesh Travel Guide',
    description: 'Janki Setu parking rules, Ganga Aarti timings & Swarg Ashram walk.',
    href: '/rishikesh-travel-guide',
  },
] as const

export const PackageDetailView = ({
  pkg,
  pagePath,
  metaTitle,
  metaDescription,
  h1,
  heroKicker,
  answerCapsule,
  itineraryHeading,
  customizerHeading,
  faqKicker,
  faqHeading,
  isPremiumBadge = false,
}: PackageDetailViewProps): ReactElement => {
  const siblingLinks = STAY_PACKAGES.filter(
    (item) => item.slug !== pkg.slug && Boolean(item.detailPath)
  ).map((item) => ({
    title: `${item.durationLabel} (₹${item.offerPriceDisplay})`,
    description: `${item.title} — ${item.roomCategory} & ${item.scootyDays}-day scooty.`,
    href: item.detailPath!,
  }))

  const crossLinks = [
    packageDetailCrossLinks[0],
    ...siblingLinks,
    packageDetailCrossLinks[1],
    packageDetailCrossLinks[2],
    packageDetailCrossLinks[3],
  ]
  const schema = buildPackageDetailPageSchema({
    pkg,
    title: metaTitle,
    description: metaDescription,
    path: pagePath,
  })

  return (
    <div className="min-h-screen bg-surface flex flex-col">
      <JsonLd data={schema} />
      <Header />

      <main className="flex-1">
        <section className="bg-deep-indigo text-white pt-20 pb-14 md:pt-24 md:pb-16 px-5 md:px-6 border-b border-outline">
          <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            <div className="lg:col-span-7 flex flex-col gap-5">
              <nav aria-label="Breadcrumb" className="text-sm text-white/75">
                <Link href="/" className="hover:text-accent-light transition-colors">
                  Home
                </Link>
                <span className="mx-2">/</span>
                <Link href="/packages" className="hover:text-accent-light transition-colors">
                  Packages
                </Link>
                <span className="mx-2">/</span>
                <span className="text-white">{pkg.shortTitle}</span>
              </nav>

              <div className="flex flex-wrap items-center gap-2.5">
                <span className="font-label text-label-md text-accent-light uppercase tracking-widest">
                  {heroKicker}
                </span>
                {pkg.isPopular && (
                  <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-accent text-on-accent font-label text-label-sm">
                    <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Bestselling Package</span>
                  </span>
                )}
                {isPremiumBadge && (
                  <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-accent text-on-accent font-label text-label-sm">
                    <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Premium Stay</span>
                  </span>
                )}
              </div>

              <h1 className="font-headline text-display-md-mobile md:text-display-lg text-white leading-tight">
                {h1}
              </h1>

              <div className="flex flex-wrap items-baseline gap-3">
                <span className="font-headline text-display-md text-accent-light tabular-nums">
                  ₹{pkg.offerPriceDisplay}
                </span>
                <span className="font-body text-body-lg text-white/80">/ Couple</span>
                <span className="font-body text-body-md text-white/70 line-through tabular-nums">
                  Actual ₹{pkg.actualValueDisplay}
                </span>
                <span className="px-3 py-1 rounded-full bg-pine text-on-pine font-label text-label-md tabular-nums">
                  Save ₹{pkg.savingsDisplay}
                </span>
              </div>

              <p className="font-body text-body-lg text-white/90 max-w-2xl leading-relaxed">
                {answerCapsule}
              </p>

              <div className="flex flex-wrap gap-3 pt-1">
                <TrackedLink
                  href={pkg.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  eventName="whatsapp_click"
                  eventParams={{ placement: 'packages_cta' }}
                  className="btn-primary inline-flex items-center gap-2"
                >
                  <MessageCircle className="w-5 h-5" aria-hidden="true" />
                  <span>Book Base Package on WhatsApp</span>
                </TrackedLink>
                <a
                  href="#customize"
                  className="btn-outline !text-white !border-white/30 hover:!bg-white/10 inline-flex items-center gap-2"
                >
                  <SlidersHorizontal className="w-4 h-4" aria-hidden="true" />
                  <span>Customize This Package</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="relative h-72 sm:h-80 lg:h-96 rounded-2xl overflow-hidden border border-white/20 shadow-lg">
                <Image
                  src={pkg.image}
                  alt={`${pkg.roomCategory} included in ${pkg.title} at Hotel Shivay Palace Rishikesh`}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover"
                />
                <div className="absolute bottom-3 left-3 right-3 bg-deep-indigo/90 backdrop-blur-sm border border-white/20 rounded-xl px-4 py-3 flex items-center justify-between gap-3">
                  <div>
                    <span className="block font-title text-title-md text-white">
                      {pkg.roomCategory} · {pkg.scootyDays} Days Scooty
                    </span>
                    <span className="font-body text-xs text-white/80">
                      100% Pure Veg Breakfast &amp; Dinner Included
                    </span>
                  </div>
                  <span className="font-label text-label-md text-accent-light shrink-0">
                    {pkg.durationLabel}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* What's Included vs. Package Terms */}
        <section className="py-section-sm md:py-14 px-5 md:px-6 bg-surface border-b border-outline">
          <div className="max-w-7xl mx-auto flex flex-col gap-8">
            <div className="max-w-2xl">
              <span className="font-label text-label-md text-pine uppercase tracking-widest">
                Package Breakdown
              </span>
              <h2 className="font-headline text-display-md-mobile md:text-display-md text-primary mt-1">
                What&apos;s Included &amp; Transparent Package Terms
              </h2>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="bg-surface-elevated border border-outline rounded-2xl p-6 flex flex-col gap-4">
                <div className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-5 h-5 text-pine shrink-0" aria-hidden="true" />
                  <h3 className="font-headline text-headline-md text-primary">
                    Included in ₹{pkg.offerPriceDisplay}/Couple
                  </h3>
                </div>
                <ul className="space-y-3">
                  {pkg.inclusions.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 font-body text-body-md text-on-surface-elevated"
                    >
                      <Check className="w-4 h-4 text-pine shrink-0 mt-1" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                {pkg.whoItFits && pkg.whoItFits.length > 0 && (
                  <div className="pt-3 border-t border-outline">
                    <span className="font-label text-label-md text-pine uppercase tracking-wider block mb-2">
                      Ideal For
                    </span>
                    <ul className="space-y-1.5 font-body text-body-md text-muted">
                      {pkg.whoItFits.map((fit) => (
                        <li key={fit}>• {fit}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>

              <div className="bg-surface-elevated border border-outline rounded-2xl p-6 flex flex-col gap-4">
                <div className="flex items-center gap-2.5">
                  <ShieldCheck className="w-5 h-5 text-accent-hover shrink-0" aria-hidden="true" />
                  <h3 className="font-headline text-headline-md text-primary">
                    Scooty, Taxes &amp; Check-In Rules
                  </h3>
                </div>
                <ul className="space-y-3 font-body text-body-md text-muted">
                  <li>
                    <strong className="text-primary">Scooty Fuel &amp; Licence:</strong>{' '}
                    {PACKAGE_TERMS.scootyRule}
                  </li>
                  <li>
                    <strong className="text-primary">Pure Veg Kitchen:</strong>{' '}
                    {PACKAGE_TERMS.mealsNote}
                  </li>
                  <li>
                    <strong className="text-primary">Taxes &amp; Seasonality:</strong>{' '}
                    {PACKAGE_TERMS.taxesNote} {PACKAGE_TERMS.seasonalNote}
                  </li>
                  <li>
                    <strong className="text-primary">Check-in &amp; Check-out:</strong>{' '}
                    {hotelData.policies.checkInTime} check-in and {hotelData.policies.checkOutTime}{' '}
                    check-out. Both adult guests must present valid original government photo IDs.
                  </li>
                  <li>
                    <strong className="text-primary">Cancellation:</strong> Free cancellation up to{' '}
                    {hotelData.policies.freeCancellationWindow}. See{' '}
                    <Link
                      href="/cancellation-policy"
                      className="text-primary font-semibold underline hover:text-accent"
                    >
                      Cancellation Policy
                    </Link>{' '}
                    &amp;{' '}
                    <Link
                      href="/terms-and-conditions"
                      className="text-primary font-semibold underline hover:text-accent"
                    >
                      Terms
                    </Link>
                    .
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Day-by-Day Itinerary */}
        {pkg.dayByDayItinerary && pkg.dayByDayItinerary.length > 0 && (
          <section className="py-section-sm md:py-14 px-5 md:px-6 bg-surface-container border-b border-outline">
            <div className="max-w-7xl mx-auto flex flex-col gap-8">
              <div className="max-w-2xl">
                <div className="flex items-center gap-2 text-pine font-label text-label-md uppercase tracking-widest mb-1">
                  <CalendarDays className="w-4 h-4" aria-hidden="true" />
                  <span>Day-by-Day Plan</span>
                </div>
                <h2 className="font-headline text-display-md-mobile md:text-display-md text-primary">
                  {itineraryHeading}
                </h2>
              </div>

              <div
                className={`grid grid-cols-1 gap-6 ${
                  pkg.dayByDayItinerary.length === 4 ? 'md:grid-cols-2' : 'md:grid-cols-3'
                }`}
              >
                {pkg.dayByDayItinerary.map((item) => (
                  <article
                    key={item.day}
                    className="bg-surface-elevated border border-outline rounded-2xl p-6 flex flex-col gap-2.5"
                  >
                    <span className="inline-flex self-start px-3 py-1 rounded-full bg-pine-soft text-pine font-label text-label-md">
                      {item.day}
                    </span>
                    <h3 className="font-headline text-headline-md text-primary">{item.title}</h3>
                    <p className="font-body text-body-md text-muted leading-relaxed">
                      {item.summary}
                    </p>
                  </article>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Interactive Customizer */}
        <section
          id="customize"
          className="py-section-sm md:py-14 px-5 md:px-6 bg-surface border-b border-outline scroll-mt-20"
        >
          <div className="max-w-5xl mx-auto flex flex-col gap-6">
            <div className="max-w-2xl">
              <span className="font-label text-label-md text-pine uppercase tracking-widest">
                Flexible Trip Builder
              </span>
              <h2 className="font-headline text-display-md-mobile md:text-display-md text-primary mt-1">
                {customizerHeading}
              </h2>
              <p className="font-body text-body-lg text-muted mt-1">
                Need a room upgrade, extra night, cab instead of scooty, or Jain meals? Tailor your
                preferences below and send directly to our desk.
              </p>
            </div>

            <PackageCustomizer
              slug={pkg.slug}
              name={pkg.title}
              duration={pkg.durationLabel}
              basePriceDisplay={pkg.offerPriceDisplay}
              includedRoom={pkg.roomCategory}
              includedScootyDays={pkg.scootyDays}
              sourcePage={pagePath}
            />
          </div>
        </section>

        {pkg.faqs && pkg.faqs.length > 0 && (
          <FaqSection
            kicker={faqKicker}
            title={faqHeading}
            faqs={pkg.faqs}
            backgroundClassName="bg-surface-container border-b border-outline"
          />
        )}

        <section className="py-12 px-5 md:px-6 bg-surface">
          <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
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
        </section>
      </main>

      <Footer />
    </div>
  )
}
