import type { Metadata } from 'next'
import Link from 'next/link'
import type { ReactElement } from 'react'
import {
  ArrowRight,
  BedDouble,
  Clock,
  Droplets,
  Leaf,
  MapPin,
  MessageCircle,
  ParkingCircle,
  Phone,
  Train,
} from 'lucide-react'
import { FaqSection } from '@/components/FaqSection'
import { Footer } from '@/components/Footer'
import { Header } from '@/components/Header'
import { JsonLd } from '@/components/JsonLd'
import { Rooms } from '@/components/Rooms'
import { TrackedLink } from '@/components/TrackedLink'
import { HEMKUND_SAHIB_FAQS, LANDMARKS, TRANSIT_HUBS, hotelData } from '@/data/hotel'
import { buildPageMetadata } from '@/lib/metadata'
import { buildLocalStayPageSchema } from '@/lib/schema'

const PAGE_PATH = '/stay-near-hemkund-sahib-gurudwara'
const PAGE_TITLE = 'Hotel Near Hemkund Sahib Gurudwara | Hotel Shivay Palace'
const PAGE_DESCRIPTION =
  'Family hotel 600 m (8-min walk / 3-min drive via NH-7) from Gurudwara Sri Hemkunt Sahib, Muni Ki Reti. 24x7 desk, AC rooms ₹2,399+ & Pure Veg dining.'

export const metadata: Metadata = buildPageMetadata({
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  path: PAGE_PATH,
  ogTitle: `Hotel Near Hemkund Sahib Gurudwara | ${hotelData.name} Rishikesh`,
  ogDescription:
    'Family stopover 600 m from Gurudwara Sri Hemkunt Sahib in Muni Ki Reti with NH-7 access, 24x7 reception, hot water, and 100% Pure Veg food.',
})

const yatraEssentials = [
  {
    icon: MapPin,
    title: '600 m to Gurudwara Sri Hemkunt Sahib',
    detail: '8-minute walk or 650 m (3-minute drive) via NH-7 on the same west bank.',
  },
  {
    icon: Clock,
    title: '24x7 Reception & Luggage Storage',
    detail: 'Smooth support for early-morning yatra departures and late highway arrivals.',
  },
  {
    icon: Leaf,
    title: '100% Pure Veg Dining',
    detail: `In-house pure vegetarian kitchen and Rooftop Cafe opening daily at ${hotelData.cafe.opensDisplay}.`,
  },
  {
    icon: Droplets,
    title: 'Hot Water 24/7 & AC Rooms',
    detail: 'Restful comfort for elders and families before or after mountain travel.',
  },
  {
    icon: ParkingCircle,
    title: 'Parking Convenience',
    detail: 'Guest parking facility plus Janki Setu Parking 220 m (3-minute walk) away.',
  },
  {
    icon: Train,
    title: 'Easy Transit Access',
    detail: '3.5 km from Rishikesh Railway Station and 19 km from Dehradun Airport.',
  },
] as const

const nearbySubsetNames = new Set([
  'Gurudwara Sri Hemkunt Sahib',
  'Shri Kailash Ashram',
  'Janki Setu Parking',
  'Purnanand Ghat & Ashram',
  'Janki Setu',
  'Parmarth Niketan Ashram (Ganga Aarti)',
])

const crossLinks = [
  {
    title: 'Stay Near Janki Setu & Swarg Ashram',
    description: 'Explore all 13 walking landmarks across Muni Ki Reti and Parmarth Niketan.',
    href: '/stay-near-janki-setu',
  },
  {
    title: 'Compare All Room Categories',
    description: 'Check bed setups, guest capacity, and indicative tariffs starting ₹2,399.',
    href: '/rooms',
  },
  {
    title: '100% Pure Veg Rooftop Cafe',
    description: 'View morning breakfast parathas, masala chai, and Satvik dinner options.',
    href: '/rooftop-cafe',
  },
  {
    title: 'Rishikesh Travel Guide',
    description: 'Janki Setu parking rules, Ganga Aarti timings & Tapovan vs. Muni Ki Reti guide.',
    href: '/rishikesh-travel-guide',
  },
] as const

const StayNearHemkundSahibPage = (): ReactElement => {
  const schema = buildLocalStayPageSchema({
    title: PAGE_TITLE,
    path: PAGE_PATH,
    description: PAGE_DESCRIPTION,
    breadcrumbName: 'Stay Near Hemkund Sahib Gurudwara',
    faqs: HEMKUND_SAHIB_FAQS,
  })

  const yatraLandmarks = LANDMARKS.filter((item) => nearbySubsetNames.has(item.name))
  const keyTransit = TRANSIT_HUBS.filter(
    (hub) => hub.name === 'Rishikesh Railway Station' || hub.name === 'Dehradun Airport'
  )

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
              <span className="text-white">Stay Near Hemkund Sahib Gurudwara</span>
            </nav>

            <p className="font-label text-label-md text-accent-light uppercase tracking-widest mb-3">
              Yatra &amp; Family Stopover · Muni Ki Reti (NH-7)
            </p>
            <h1 className="font-headline text-display-md-mobile md:text-display-lg text-white max-w-4xl leading-tight mb-5">
              Family Hotel Near Gurudwara Sri Hemkunt Sahib, Rishikesh
            </h1>
            <p className="font-body text-body-lg text-white/90 max-w-3xl leading-relaxed mb-8">
              Located 600 m (an 8-minute walk or 650 m / 3-minute drive via NH-7) from Gurudwara
              Sri Hemkunt Sahib in Muni Ki Reti, Hotel Shivay Palace gives yatris and families quiet
              3-star AC rooms, 24-hour reception, luggage storage, and direct highway connectivity
              for Hemkund Sahib and Char Dham departures.
            </p>

            <div className="flex flex-wrap gap-3 md:gap-4">
              <TrackedLink
                href={hotelData.whatsappYatraGroupHref}
                target="_blank"
                rel="noopener noreferrer"
                eventName="whatsapp_click"
                eventParams={{ placement: 'yatra_group_cta' }}
                className="btn-primary inline-flex items-center gap-2"
              >
                <MessageCircle className="w-5 h-5" aria-hidden="true" />
                <span>Enquire for Family / Group Yatra Stay on WhatsApp</span>
              </TrackedLink>
              <TrackedLink
                href={hotelData.phoneHref}
                eventName="phone_click"
                eventParams={{ placement: 'contact' }}
                className="btn-outline !text-white !border-white/30 hover:!bg-white/10 inline-flex items-center gap-2"
              >
                <Phone className="w-4 h-4" aria-hidden="true" />
                <span>Call {hotelData.phoneDisplay}</span>
              </TrackedLink>
            </div>
          </div>
        </section>

        <section className="py-section-sm md:py-section-lg px-5 md:px-6 bg-surface border-b border-outline">
          <div className="max-w-7xl mx-auto flex flex-col gap-8">
            <div className="max-w-3xl flex flex-col gap-2">
              <span className="font-label text-label-md text-pine uppercase tracking-widest">
                Stopover Essentials
              </span>
              <h2 className="font-headline text-display-md-mobile md:text-display-md text-primary text-balance">
                Built for Clean, Stress-Free Yatra Overnight Stays
              </h2>
              <p className="font-body text-body-lg text-muted">
                Practical essentials for families, senior citizens, and Sikh pilgrim groups
                halting in Rishikesh before or after their hill journey.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {yatraEssentials.map((item) => {
                const IconComponent = item.icon
                return (
                  <article
                    key={item.title}
                    className="bg-surface-elevated rounded-xl p-6 border border-outline flex items-start gap-4"
                  >
                    <div className="w-11 h-11 rounded-xl bg-pine-soft flex items-center justify-center shrink-0">
                      <IconComponent className="w-5 h-5 text-pine" aria-hidden="true" />
                    </div>
                    <div className="flex flex-col gap-1">
                      <h3 className="font-headline text-title-lg text-primary">{item.title}</h3>
                      <p className="font-body text-body-md text-muted leading-relaxed">
                        {item.detail}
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
          heading="Family & Group Rooms for Hemkund Sahib Yatris"
        />

        <section className="py-12 px-5 md:px-6 bg-surface border-b border-outline">
          <div className="max-w-7xl mx-auto bg-deep-indigo text-white rounded-2xl p-6 md:p-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
            <div className="flex flex-col gap-2 max-w-2xl">
              <div className="inline-flex items-center gap-2 text-accent-light font-label text-label-md uppercase tracking-widest">
                <BedDouble className="w-4 h-4" aria-hidden="true" />
                <span>Family &amp; Group Yatra Bookings</span>
              </div>
              <h2 className="font-headline text-headline-md md:text-display-md-mobile text-white">
                Need Multiple Rooms for Your Hemkund Sahib Jatha or Family?
              </h2>
              <p className="font-body text-body-md text-white/85 leading-relaxed">
                Deluxe and Premium rooms fit 2–3 guests comfortably while Standard rooms offer
                clean budget stopovers from ₹2,399/night. Message our front desk directly to block
                adjacent rooms for your arrival dates.
              </p>
            </div>
            <TrackedLink
              href={hotelData.whatsappYatraGroupHref}
              target="_blank"
              rel="noopener noreferrer"
              eventName="whatsapp_click"
              eventParams={{ placement: 'yatra_group_cta' }}
              className="btn-primary shrink-0 inline-flex items-center gap-2"
            >
              <MessageCircle className="w-5 h-5" aria-hidden="true" />
              <span>Enquire for Family / Group Yatra Stay on WhatsApp</span>
            </TrackedLink>
          </div>
        </section>

        <section className="py-section-sm md:py-section-lg px-5 md:px-6 bg-surface-container border-b border-outline">
          <div className="max-w-7xl mx-auto flex flex-col gap-6">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div>
                <span className="font-label text-label-md text-pine uppercase tracking-widest">
                  Verified Route Distances
                </span>
                <h2 className="font-headline text-display-md-mobile md:text-display-md text-primary mt-1">
                  Key Gurudwara, Ghat &amp; Transit Distances
                </h2>
              </div>
              <TrackedLink
                href={hotelData.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                eventName="directions_click"
                eventParams={{ source_page: PAGE_PATH }}
                className="font-label text-label-lg text-primary hover:text-accent transition-colors inline-flex items-center gap-2 shrink-0"
              >
                <MapPin className="w-4 h-4 text-pine" aria-hidden="true" />
                <span>Open Hotel on Google Maps</span>
              </TrackedLink>
            </div>

            <div className="overflow-x-auto rounded-2xl border border-outline bg-surface-elevated">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-deep-indigo text-white font-label text-label-md uppercase tracking-wider">
                    <th className="p-4">Destination</th>
                    <th className="p-4">Area / Access</th>
                    <th className="p-4">Verified Distance &amp; Time</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-outline font-body text-body-md text-on-surface-elevated">
                  {yatraLandmarks.map((item) => (
                    <tr key={item.name} className="hover:bg-surface transition-colors">
                      <td className="p-4 font-title text-title-md text-primary">
                        {item.name}
                        {item.aliases && item.aliases.length > 0 && (
                          <span className="block text-xs font-body text-muted mt-0.5">
                            {item.aliases.join(', ')}
                          </span>
                        )}
                      </td>
                      <td className="p-4 text-muted">
                        {item.bank === 'west-bank-muni-ki-reti'
                          ? 'Muni Ki Reti (Same Side)'
                          : 'Swarg Ashram (Across Janki Setu)'}
                      </td>
                      <td className="p-4 font-label text-primary">
                        {item.distance} · {item.time}
                        {item.driveNote && (
                          <span className="block text-xs font-body text-muted mt-0.5">
                            {item.driveNote}
                          </span>
                        )}
                      </td>
                    </tr>
                  ))}
                  {keyTransit.map((hub) => (
                    <tr key={hub.name} className="hover:bg-surface transition-colors">
                      <td className="p-4 font-title text-title-md text-primary">{hub.name}</td>
                      <td className="p-4 text-muted">Regional Transit Hub</td>
                      <td className="p-4 font-label text-primary">
                        {hub.distance} · {hub.time}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        <FaqSection
          kicker="Hemkund Sahib Yatra FAQs"
          title="Frequently Asked Stopover Questions"
          faqs={HEMKUND_SAHIB_FAQS}
          backgroundClassName="bg-surface border-b border-outline"
        />

        <section className="py-12 px-5 md:px-6 bg-surface-container">
          <div className="max-w-7xl mx-auto flex flex-col gap-6">
            <h2 className="font-headline text-headline-md text-primary">
              More From Hotel Shivay Palace
            </h2>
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

export default StayNearHemkundSahibPage
