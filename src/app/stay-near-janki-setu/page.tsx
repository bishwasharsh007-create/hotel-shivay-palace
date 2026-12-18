import type { Metadata } from 'next'
import Link from 'next/link'
import type { ReactElement } from 'react'
import {
  ArrowRight,
  Car,
  Compass,
  Footprints,
  HeartHandshake,
  Leaf,
  MapPin,
  MessageCircle,
  Sparkles,
  Train,
} from 'lucide-react'
import { FaqSection } from '@/components/FaqSection'
import { Footer } from '@/components/Footer'
import { Header } from '@/components/Header'
import { JsonLd } from '@/components/JsonLd'
import { Rooms } from '@/components/Rooms'
import { TrackedLink } from '@/components/TrackedLink'
import { JANKI_SETU_FAQS, LANDMARKS, TRANSIT_HUBS, hotelData } from '@/data/hotel'
import { buildPageMetadata } from '@/lib/metadata'
import { buildLocalStayPageSchema } from '@/lib/schema'

const PAGE_PATH = '/stay-near-janki-setu'
const PAGE_TITLE = 'Hotel Near Janki Setu & Parmarth Niketan | Shivay Palace'
const PAGE_DESCRIPTION =
  'Car-accessible stay behind Shri Kailash Ashram, 220 m to Janki Setu Parking. Walk across Janki Setu to Parmarth Niketan, Gita Bhawan & Ram Jhula.'

export const metadata: Metadata = buildPageMetadata({
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  path: PAGE_PATH,
  ogTitle: `Hotel Near Janki Setu & Parmarth Niketan | ${hotelData.name}`,
  ogDescription:
    'Park easily near Janki Setu Parking (220 m) on the Muni Ki Reti bank and walk across Janki Setu to Parmarth Niketan, Gita Bhawan & Ram Jhula.',
})

const fitCards = [
  {
    icon: Car,
    title: 'Driving Families & Car Travelers',
    description:
      'Skip hauling heavy suitcases across pedestrian bridges. Our entrance behind Shri Kailash Ashram (51 m) is car-accessible and 220 m (3-min walk) from Janki Setu Parking and Kailash Gate (290 m).',
  },
  {
    icon: Sparkles,
    title: 'Parmarth Niketan & Purnanand Ghat Ganga Aarti Visitors',
    description:
      'Attend morning or evening Ganga Aarti at Purnanand Ghat (350 m, 4-min walk) on the same bank, or walk 1.1 km (16 min) across Janki Setu to Parmarth Niketan Ashram without traffic.',
  },
  {
    icon: HeartHandshake,
    title: 'Ashram & Retreat Guests',
    description:
      'A calm 3-star alternative with AC, 24/7 hot water, and high-speed Wi-Fi whenever rooms inside Parmarth Niketan, Gita Bhawan, Vanprastha Ashram, or Ved Niketan Ashram are full.',
  },
  {
    icon: Footprints,
    title: 'Couples & Weekend Explorers',
    description:
      'Stroll across Janki Setu to Ram Jhula (1.4 km) and Beatles Ashram / 84 Kutia (1.2 km), then unwind back at our 100% Pure Veg Rooftop Cafe before 11:00 PM last order.',
  },
] as const

const crossLinks = [
  {
    title: 'Compare Room Tariffs',
    description: 'View Standard, Deluxe, Premium, and Window room specs from ₹2,399.',
    href: '/rooms',
  },
  {
    title: '100% Pure Veg Rooftop Cafe',
    description: 'Breakfast from 7:00 AM, sunset chai, and North Indian dinners overlooking Janki Setu.',
    href: '/rooftop-cafe',
  },
  {
    title: 'Hotel Near Hemkund Sahib Gurudwara',
    description: 'Yatra & family NH-7 stopover just 600 m from Gurudwara Sri Hemkunt Sahib.',
    href: '/stay-near-hemkund-sahib-gurudwara',
  },
  {
    title: 'Rishikesh Travel Guide',
    description: 'Janki Setu parking rules, Ganga Aarti timings & Swarg Ashram walking loop.',
    href: '/rishikesh-travel-guide',
  },
] as const

const StayNearJankiSetuPage = (): ReactElement => {
  const schema = buildLocalStayPageSchema({
    title: PAGE_TITLE,
    path: PAGE_PATH,
    description: PAGE_DESCRIPTION,
    breadcrumbName: 'Stay Near Janki Setu',
    faqs: JANKI_SETU_FAQS,
  })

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
              <span className="text-white">Stay Near Janki Setu</span>
            </nav>

            <p className="font-label text-label-md text-accent-light uppercase tracking-widest mb-3">
              Muni Ki Reti · Car-Accessible West Bank
            </p>
            <h1 className="font-headline text-display-md-mobile md:text-display-lg text-white max-w-4xl leading-tight mb-5">
              Hotel Near Janki Setu Parking &amp; Parmarth Niketan, Rishikesh
            </h1>
            <p className="font-body text-body-lg text-white/90 max-w-3xl leading-relaxed mb-8">
              Hotel Shivay Palace sits behind Shri Kailash Ashram (51 m) on the car-accessible Muni
              Ki Reti bank, just a 3-minute walk (220 m) from Janki Setu Parking and 6 minutes (450 m)
              from Janki Setu. Guests arrive cleanly by car, then walk across Janki Setu straight
              into Swarg Ashram for Parmarth Niketan, Gita Bhawan, Beatles Ashram, and Ram Jhula.
            </p>

            <div className="flex flex-wrap gap-3 md:gap-4">
              <TrackedLink
                href={hotelData.whatsappJankiSetuHref}
                target="_blank"
                rel="noopener noreferrer"
                eventName="whatsapp_click"
                eventParams={{ placement: 'janki_setu_cta' }}
                className="btn-primary inline-flex items-center gap-2"
              >
                <MessageCircle className="w-5 h-5" aria-hidden="true" />
                <span>Book Direct on WhatsApp</span>
              </TrackedLink>
              <Link
                href="#rooms"
                className="btn-outline !text-white !border-white/30 hover:!bg-white/10 inline-flex items-center gap-2"
              >
                <span>View Room Tariffs</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              <TrackedLink
                href={hotelData.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                eventName="directions_click"
                eventParams={{ source_page: PAGE_PATH }}
                className="btn-outline !text-accent-light !border-white/25 hover:!bg-white/10 inline-flex items-center gap-2"
              >
                <MapPin className="w-4 h-4" aria-hidden="true" />
                <span>Google Maps Directions</span>
              </TrackedLink>
            </div>
          </div>
        </section>

        <section className="py-section-sm md:py-section-lg px-5 md:px-6 bg-surface border-b border-outline">
          <div className="max-w-7xl mx-auto flex flex-col gap-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div className="max-w-3xl flex flex-col gap-2">
                <span className="font-label text-label-md text-pine uppercase tracking-widest">
                  Verified Landmark Guide
                </span>
                <h2 className="font-headline text-display-md-mobile md:text-display-md text-primary text-balance">
                  13 Ashrams, Ghats &amp; Bridges Within Walking Reach
                </h2>
                <p className="font-body text-body-lg text-muted">
                  Exact walking distances measured from Hotel Shivay Palace in Muni Ki Reti—covering
                  same-side car-accessible landmarks and Swarg Ashram spots across Janki Setu.
                </p>
              </div>
              <TrackedLink
                href={hotelData.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                eventName="directions_click"
                eventParams={{ source_page: PAGE_PATH }}
                className="font-label text-label-lg text-primary hover:text-accent transition-colors inline-flex items-center gap-2 shrink-0"
              >
                <Compass className="w-4 h-4 text-pine" aria-hidden="true" />
                <span>Verify Route on Google Maps</span>
              </TrackedLink>
            </div>

            <div className="overflow-x-auto rounded-2xl border border-outline bg-surface-elevated">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-deep-indigo text-white font-label text-label-md uppercase tracking-wider">
                    <th className="p-4">Landmark</th>
                    <th className="p-4">Bank / Access Side</th>
                    <th className="p-4">Distance &amp; Time</th>
                    <th className="p-4">Access Note</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-outline font-body text-body-md text-on-surface-elevated">
                  {LANDMARKS.map((item) => {
                    const isWestBank = item.bank === 'west-bank-muni-ki-reti'
                    return (
                      <tr key={item.name} className="hover:bg-surface transition-colors">
                        <td className="p-4 align-top">
                          <span className="font-title text-title-md text-primary block">
                            {item.name}
                          </span>
                          {item.aliases && item.aliases.length > 0 && (
                            <span className="text-xs text-muted block mt-0.5">
                              Also known as: {item.aliases.join(', ')}
                            </span>
                          )}
                        </td>
                        <td className="p-4 align-top">
                          <span
                            className={`inline-flex items-center px-2.5 py-1 rounded-full font-label text-label-md ${
                              isWestBank
                                ? 'bg-pine-soft text-pine'
                                : 'bg-accent-soft text-on-accent'
                            }`}
                          >
                            {isWestBank
                              ? 'Muni Ki Reti · Same Side'
                              : 'Swarg Ashram · Across Janki Setu'}
                          </span>
                        </td>
                        <td className="p-4 align-top whitespace-nowrap font-label text-primary">
                          <div>{item.distance} · {item.time}</div>
                          {item.driveNote && (
                            <div className="text-xs text-muted font-body mt-0.5">
                              {item.driveNote}
                            </div>
                          )}
                        </td>
                        <td className="p-4 align-top text-muted">
                          {item.note
                            ? item.note
                            : isWestBank
                              ? 'Same river bank; car and pedestrian accessible'
                              : 'Walk straight across Janki Setu pedestrian bridge'}
                        </td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {TRANSIT_HUBS.map((hub) => (
                <div
                  key={hub.name}
                  className="bg-surface-container rounded-xl p-4 border border-outline flex items-center justify-between gap-3"
                >
                  <div className="flex items-center gap-3">
                    <Train className="w-5 h-5 text-pine shrink-0" aria-hidden="true" />
                    <span className="font-title text-title-md text-primary">{hub.name}</span>
                  </div>
                  <span className="font-label text-label-md text-muted shrink-0">
                    {hub.distance} · {hub.time}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-section-sm md:py-section-lg px-5 md:px-6 bg-surface-container border-b border-outline">
          <div className="max-w-7xl mx-auto flex flex-col gap-8">
            <div className="max-w-2xl flex flex-col gap-2">
              <span className="font-label text-label-md text-pine uppercase tracking-widest">
                Location Advantage
              </span>
              <h2 className="font-headline text-display-md-mobile md:text-display-md text-primary text-balance">
                Who This Janki Setu Location Fits Best
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {fitCards.map((card) => {
                const IconComponent = card.icon
                return (
                  <article
                    key={card.title}
                    className="bg-surface-elevated rounded-xl p-6 border border-outline flex items-start gap-4"
                  >
                    <div className="w-12 h-12 rounded-xl bg-pine-soft flex items-center justify-center shrink-0">
                      <IconComponent className="w-6 h-6 text-pine" aria-hidden="true" />
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <h3 className="font-headline text-headline-md text-primary">{card.title}</h3>
                      <p className="font-body text-body-md text-muted leading-relaxed">
                        {card.description}
                      </p>
                    </div>
                  </article>
                )
              })}
            </div>
          </div>
        </section>

        <Rooms
          enquireTarget="contact"
          showViewAllLink={false}
          sourcePage={PAGE_PATH}
          heading="AC Rooms Near Janki Setu Starting ₹2,399"
        />

        <section className="py-12 px-5 md:px-6 bg-surface border-b border-outline">
          <div className="max-w-7xl mx-auto bg-deep-indigo text-white rounded-2xl p-6 md:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="flex flex-col gap-2 max-w-2xl">
              <div className="inline-flex items-center gap-2 text-accent-light font-label text-label-md uppercase tracking-widest">
                <Leaf className="w-4 h-4" aria-hidden="true" />
                <span>100% Pure Vegetarian Dining</span>
              </div>
              <h2 className="font-headline text-headline-md md:text-display-md-mobile text-white">
                Unwind at Our Pure Veg Rooftop Cafe After Ganga Aarti
              </h2>
              <p className="font-body text-body-md text-white/85 leading-relaxed">
                Open daily from {hotelData.cafe.opensDisplay} to {hotelData.cafe.lastOrderDisplay}{' '}
                last order with {hotelData.cafe.menuItemsCount} vegetarian dishes, morning chai,
                and open-air Himalayan views right above Muni Ki Reti.
              </p>
            </div>
            <Link href="/rooftop-cafe" className="btn-primary shrink-0 inline-flex items-center gap-2">
              <span>Explore Pure Veg Menu</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </section>

        <FaqSection
          kicker="Janki Setu & Swarg Ashram FAQs"
          title="Frequently Asked Location & Stay Questions"
          faqs={JANKI_SETU_FAQS}
          backgroundClassName="bg-surface-container border-b border-outline"
        />

        <section className="py-12 px-5 md:px-6 bg-surface">
          <div className="max-w-7xl mx-auto flex flex-col gap-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <h2 className="font-headline text-headline-md text-primary">
                Plan More of Your Rishikesh Stay
              </h2>
              <Link
                href="/packages"
                className="font-label text-label-lg text-pine hover:text-primary transition-colors inline-flex items-center gap-1.5"
              >
                <span>Couple Packages With Scooty (From ₹8,499)</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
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

export default StayNearJankiSetuPage
