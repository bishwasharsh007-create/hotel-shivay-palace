import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import type { ReactElement } from 'react'
import {
  Sunset,
  Mountain,
  Music,
  Utensils,
  MessageCircle,
  Star,
  Clock,
  Leaf,
  Footprints,
} from 'lucide-react'
import { Header } from '@/components/Header'
import { FaqSection } from '@/components/FaqSection'
import { Footer } from '@/components/Footer'
import { JsonLd } from '@/components/JsonLd'
import { TrackedLink } from '@/components/TrackedLink'
import { ROOFTOP_MENU_SECTIONS, hotelData } from '@/data/hotel'
import { buildCafePageSchema } from '@/lib/schema'
import { buildPageMetadata } from '@/lib/metadata'

export const metadata: Metadata = buildPageMetadata({
  title: 'Pure Veg Rooftop Cafe Near Janki Setu | Hotel Shivay Palace',
  description:
    '100% Pure Veg Rooftop Cafe in Muni Ki Reti, 3 min from Janki Setu Parking. Open 7 AM–11 PM last order with 50+ veg items & Himalayan sunset views.',
  path: '/rooftop-cafe',
  ogTitle: 'Pure Veg Rooftop Cafe Near Janki Setu | Hotel Shivay Palace',
  ogDescription:
    '100% Pure Vegetarian rooftop dining with Himalayan views, 3 minutes from Janki Setu Parking in Rishikesh.',
})

const highlightIcons = [Sunset, Mountain, Utensils, Music]

const quickFacts = [
  { label: 'Kitchen Policy', value: '100% Pure Veg' },
  { label: 'Daily Hours', value: '7:00 AM – 11:00 PM' },
  { label: 'Setting', value: 'Open-Air Hill & Ganga Views' },
  { label: 'Parking Access', value: '3-Min Walk (Janki Setu Parking)' },
  { label: 'Entry', value: 'Walk-ins Welcome' },
]

const RooftopCafePage = (): ReactElement => {
  const schema = buildCafePageSchema()

  return (
    <div className="min-h-screen bg-surface flex flex-col">
      <JsonLd data={schema} />
      <Header />

      <main className="flex-1">
        <section className="relative pt-24 pb-16 md:pt-28 md:pb-20 px-5 md:px-6 overflow-hidden text-white">
          <div className="absolute inset-0">
            <Image
              src={hotelData.cafe.backgroundImage}
              alt="Hotel Shivay Palace Pure Veg Rooftop Cafe evening view in Rishikesh"
              fill
              priority
              sizes="100vw"
              className="object-cover"
            />
            <div className="cafe-gradient opacity-90 absolute inset-0" />
          </div>

          <div className="relative z-10 max-w-7xl mx-auto">
            <nav aria-label="Breadcrumb" className="text-sm text-white/75 mb-4">
              <Link href="/" className="hover:text-accent-light transition-colors">
                Home
              </Link>
              <span className="mx-2">/</span>
              <span className="text-white">Rooftop Cafe</span>
            </nav>

            <div className="flex items-center gap-2 mb-3">
              <Leaf className="w-5 h-5 text-accent-light" aria-hidden="true" />
              <p className="text-accent-light font-semibold tracking-wider uppercase text-sm">
                100% Pure Vegetarian Kitchen
              </p>
            </div>
            <h1 className="font-headline text-display-md-mobile md:text-display-md font-bold mb-5 max-w-4xl leading-tight">
              100% Pure Veg Rooftop Cafe Near Janki Setu, Rishikesh
            </h1>
            <p className="text-white/90 text-lg max-w-3xl mb-8 leading-relaxed">
              Perched atop {hotelData.name} behind Shri Kailash Ashram (220 m from Janki Setu
              Parking), our 100% Pure Vegetarian rooftop terrace welcomes both staying guests and
              walk-in diners for sunrise masala chai, Himalayan lunches, and relaxed dinners after
              evening Ganga Aarti.
            </p>

            <div className="flex flex-wrap gap-4">
              <TrackedLink
                href={hotelData.whatsappCafeHref}
                target="_blank"
                rel="noopener noreferrer"
                eventName="whatsapp_click"
                eventParams={{ placement: 'rooftop_cta' }}
                className="btn-primary inline-flex items-center gap-2"
              >
                <MessageCircle className="w-5 h-5" aria-hidden="true" />
                <span>Reserve a Table on WhatsApp</span>
              </TrackedLink>
              <Link href="/contact#booking" className="btn-outline inline-flex items-center gap-2">
                Book a Stay + Cafe Visit
              </Link>
            </div>

            {/* Answer-First Quick Facts Strip */}
            <div className="mt-10 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 bg-deep-indigo/60 backdrop-blur-sm rounded-2xl p-5 border border-white/20">
              {quickFacts.map((fact) => (
                <div key={fact.label}>
                  <p className="text-xs uppercase tracking-wider text-accent-light font-semibold">
                    {fact.label}
                  </p>
                  <p className="text-base md:text-lg font-bold text-white mt-1">{fact.value}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Crawlable Server-Rendered Pure Veg Menu Highlights */}
        <section className="py-section-sm md:py-section-lg px-5 md:px-6 bg-surface border-b border-outline">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-10">
              <span className="font-label text-label-md text-pine uppercase tracking-widest">
                100% Pure Vegetarian Menu
              </span>
              <h2 className="font-headline text-display-md-mobile md:text-display-md text-primary mt-2 mb-3">
                Pure Veg Menu Highlights
              </h2>
              <p className="font-body text-body-lg text-muted max-w-2xl mx-auto">
                Prepared fresh in a strictly vegetarian kitchen—ideal for families, yatris, and
                wellness travelers.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {ROOFTOP_MENU_SECTIONS.map((section) => (
                <div
                  key={section.id}
                  id={section.id}
                  className="bg-surface-elevated border border-outline rounded-xl p-6 flex flex-col gap-4"
                >
                  <div className="border-b border-outline pb-3">
                    <h3 className="font-headline text-headline-md text-primary">{section.title}</h3>
                    <p className="font-body text-body-md text-muted mt-1">{section.subtitle}</p>
                  </div>
                  <ul className="space-y-3">
                    {section.items.map((dish) => (
                      <li key={dish.name} className="flex flex-col gap-0.5">
                        <span className="font-title text-title-md text-primary">{dish.name}</span>
                        <span className="font-body text-body-md text-muted">
                          {dish.description}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            <p className="text-center font-body text-body-md text-pine font-semibold mt-8">
              50+ pure veg items available — ask on WhatsApp for today&apos;s full menu.
            </p>
          </div>
        </section>

        {/* Atmosphere & Walking Directions */}
        <section className="py-section-sm md:py-section-lg px-5 md:px-6 bg-surface-container border-b border-outline">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-10">
              <span className="font-label text-label-md text-pine uppercase tracking-widest">
                Menu &amp; Atmosphere
              </span>
              <h2 className="font-headline text-display-md-mobile md:text-display-md text-primary mt-2 mb-3">
                What Awaits at Our Rooftop Terrace
              </h2>
              <p className="font-body text-body-lg text-muted max-w-2xl mx-auto">
                Rated {hotelData.rating.ratingValue} / {hotelData.rating.bestRating} on{' '}
                {hotelData.rating.ratingSource} ({hotelData.rating.reviewCount} reviews) across our
                property.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              {hotelData.cafe.cuisineHighlights.map((item, index) => {
                const IconComponent = highlightIcons[index] ?? Utensils
                return (
                  <div
                    key={item.title}
                    className="bg-surface-elevated rounded-xl p-6 border border-outline flex items-start gap-4"
                  >
                    <div className="w-12 h-12 rounded-xl bg-pine-soft flex items-center justify-center flex-shrink-0">
                      <IconComponent className="w-6 h-6 text-pine" aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="font-headline text-title-lg text-primary mb-1.5">
                        {item.title}
                      </h3>
                      <p className="font-body text-body-md text-muted leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </div>
                )
              })}
            </div>

            {/* Walking Directions Note */}
            <div className="mt-8 bg-surface-elevated border border-outline rounded-xl p-6 flex items-start gap-4">
              <Footprints className="w-6 h-6 text-pine shrink-0 mt-1" aria-hidden="true" />
              <div>
                <h3 className="font-headline text-title-lg text-primary mb-2">
                  Walking Directions from Parmarth Niketan, Gita Bhawan &amp; Janki Setu Parking
                </h3>
                <p className="font-body text-body-md text-muted leading-relaxed">
                  <strong>From Janki Setu Parking (220 m · 3 min walk):</strong> Walk toward Shri
                  Kailash Ashram in Muni Ki Reti; {hotelData.name} is tucked right behind the ashram
                  (51 m).{' '}
                  <strong>From Parmarth Niketan (1.1 km · 16 min walk) &amp; Gita Bhawan (1.5 km · 20 min walk):</strong>{' '}
                  Stroll north along the Swarg Ashram riverfront, cross Janki Setu (450 m from the
                  hotel) onto the Muni Ki Reti bank, and take the short lane behind Shri Kailash
                  Ashram—no auto-rickshaw needed.
                </p>
                <div className="flex flex-wrap gap-5 mt-3 font-label text-label-md">
                  <Link href="/rooms" className="text-pine hover:text-primary transition-colors">
                    Explore AC Rooms &rarr;
                  </Link>
                  <Link href="/packages" className="text-pine hover:text-primary transition-colors">
                    Couple Stay + Meals &amp; Scooty Packages &rarr;
                  </Link>
                  <Link
                    href="/stay-near-janki-setu"
                    className="text-pine hover:text-primary transition-colors"
                  >
                    Directions From Janki Setu Parking &rarr;
                  </Link>
                </div>
              </div>
            </div>

            <div className="mt-8 bg-deep-indigo text-on-deep-indigo rounded-2xl p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
              <div className="flex items-start gap-4">
                <Clock className="w-7 h-7 text-accent-light flex-shrink-0 mt-1" aria-hidden="true" />
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <Star className="w-4 h-4 text-accent-light fill-current" aria-hidden="true" />
                    <span className="font-label text-label-sm uppercase tracking-wider text-accent-light">
                      100% Pure Veg · Walk-ins Welcome
                    </span>
                  </div>
                  <h3 className="font-headline text-headline-md mb-1">
                    Planning an Evening Visit or Group Table?
                  </h3>
                  <p className="text-muted-on-dark text-sm">
                    Open daily {hotelData.cafe.opensDisplay} – {hotelData.cafe.lastOrderDisplay} (last
                    order) at {hotelData.address.full}.
                  </p>
                </div>
              </div>
              <TrackedLink
                href={hotelData.whatsappCafeHref}
                target="_blank"
                rel="noopener noreferrer"
                eventName="whatsapp_click"
                eventParams={{ placement: 'rooftop_cta' }}
                className="btn-primary whitespace-nowrap inline-flex items-center gap-2"
              >
                <MessageCircle className="w-5 h-5" aria-hidden="true" />
                <span>Reserve Table on WhatsApp</span>
              </TrackedLink>
            </div>
          </div>
        </section>

        <FaqSection
          title="Pure Veg Rooftop Cafe FAQs"
          faqs={hotelData.cafeFaqs}
          backgroundClassName="bg-surface"
        />
      </main>

      <Footer />
    </div>
  )
}

export default RooftopCafePage
