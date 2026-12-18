import type { Metadata } from 'next'
import Link from 'next/link'
import type { ReactElement } from 'react'
import { Clock, ShieldCheck } from 'lucide-react'
import { Header } from '@/components/Header'
import { Rooms } from '@/components/Rooms'
import { FaqSection } from '@/components/FaqSection'
import { Footer } from '@/components/Footer'
import { JsonLd } from '@/components/JsonLd'
import { TrackedLink } from '@/components/TrackedLink'
import { hotelData } from '@/data/hotel'
import { buildRoomsPageSchema } from '@/lib/schema'
import { buildPageMetadata } from '@/lib/metadata'

export const metadata: Metadata = buildPageMetadata({
  title: 'Rooms & Tariffs in Muni Ki Reti | Hotel Shivay Palace',
  description:
    'Book AC Standard, Deluxe & Premium rooms near Janki Setu (450 m) & Hemkund Sahib Gurudwara (600 m). Tariffs from ₹2,399/night with Wi-Fi & 24x7 desk.',
  path: '/rooms',
  ogTitle: 'Rooms & Tariffs in Muni Ki Reti | Hotel Shivay Palace',
  ogDescription:
    'Compare 4 AC room categories near Janki Setu & Gurudwara Sri Hemkunt Sahib starting ₹2,399/night.',
})

const RoomsPage = (): ReactElement => {
  const schema = buildRoomsPageSchema()

  return (
    <div className="min-h-screen bg-white flex flex-col">
      <JsonLd data={schema} />
      <Header />

      <main className="flex-1">
        <section className="bg-primary-900 text-white pt-28 pb-16 px-4 md:px-8">
          <div className="container-custom">
            <nav aria-label="Breadcrumb" className="text-sm text-white/70 mb-4">
              <Link href="/" className="hover:text-accent-400 transition-colors">
                Home
              </Link>
              <span className="mx-2">/</span>
              <span className="text-white">Rooms</span>
            </nav>
            <p className="text-accent-400 font-semibold tracking-wider uppercase mb-3">
              Accommodations in Muni Ki Reti
            </p>
            <h1 className="font-serif text-3xl md:text-5xl font-bold mb-4">
              AC Rooms &amp; Suites in Muni Ki Reti, Rishikesh
            </h1>
            <p className="text-white/80 max-w-3xl text-lg leading-relaxed">
              Four private, air-conditioned room categories on the car-accessible Muni Ki Reti
              bank—a welcoming family hotel near Janki Setu (450 m), Janki Setu Parking (220 m),
              and Gurudwara Sri Hemkunt Sahib (600 m), plus a couple-friendly stay within walking
              distance of Ram Jhula and Beatles Ashram. A comfortable modern alternative whenever
              Swarg Ashram, Parmarth Niketan, or Gita Bhawan rooms are full.
            </p>
          </div>
        </section>

        <Rooms
          enquireTarget="contact"
          showViewAllLink={false}
          heading="4 AC Room Categories Near Janki Setu"
        />

        <section className="section-padding bg-white">
          <div className="container-custom">
            <div className="text-center mb-10">
              <p className="text-accent-600 font-semibold tracking-wider uppercase mb-3">
                Side-by-Side Comparison
              </p>
              <h2 className="font-serif text-3xl md:text-4xl font-bold text-gray-900">
                Compare Room Categories
              </h2>
            </div>

            <div className="overflow-x-auto rounded-2xl border border-gray-200 shadow-sm">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-primary-900 text-white text-sm">
                    <th className="p-4 font-semibold">Room Category</th>
                    <th className="p-4 font-semibold">Bed Type</th>
                    <th className="p-4 font-semibold">Capacity</th>
                    <th className="p-4 font-semibold">TV &amp; Setup</th>
                    <th className="p-4 font-semibold">Best For</th>
                    <th className="p-4 font-semibold">Indicative Tariff</th>
                    <th className="p-4 font-semibold">Book</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100 text-sm text-gray-700">
                  {hotelData.rooms.map((room) => (
                    <tr key={room.slug} className="hover:bg-gray-50 transition-colors">
                      <td className="p-4 font-semibold text-gray-900">{room.name}</td>
                      <td className="p-4">{room.bedType}</td>
                      <td className="p-4">{room.capacity}</td>
                      <td className="p-4">{room.tvSpec}</td>
                      <td className="p-4">{room.bestFor}</td>
                      <td className="p-4 font-bold text-primary-900">
                        ₹{room.priceDisplay} / night
                      </td>
                      <td className="p-4">
                        <TrackedLink
                          href={`/contact?room=${room.slug}#booking`}
                          eventName="room_enquire_click"
                          eventParams={{ room_slug: room.slug, source_page: '/rooms' }}
                          className="inline-block bg-accent-500 text-white font-semibold px-4 py-2 rounded-lg hover:bg-accent-600 transition-colors"
                        >
                          Enquire
                        </TrackedLink>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="grid md:grid-cols-2 gap-6 mt-12">
              <div className="bg-gray-50 rounded-2xl p-6 border border-gray-100 flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-primary-100 flex items-center justify-center flex-shrink-0">
                  <Clock className="w-6 h-6 text-primary-700" />
                </div>
                <div>
                  <h3 className="font-serif text-xl font-bold text-gray-900 mb-2">
                    Check-In &amp; Check-Out Timings
                  </h3>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    Check-in: <strong>{hotelData.policies.checkInTime}</strong> | Check-out:{' '}
                    <strong>{hotelData.policies.checkOutTime}</strong>. 24-hour reception and luggage
                    storage are available on-site.
                  </p>
                </div>
              </div>

              <div className="bg-gray-50 rounded-2xl p-6 border border-gray-100 flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-cafe-100 flex items-center justify-center flex-shrink-0">
                  <ShieldCheck className="w-6 h-6 text-cafe-600" />
                </div>
                <div>
                  <h3 className="font-serif text-xl font-bold text-gray-900 mb-2">
                    Flexible Cancellation &amp; House Rules
                  </h3>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    Free cancellation up to {hotelData.policies.freeCancellationWindow}. Valid
                    government photo ID is required at check-in. Read our{' '}
                    <Link
                      href="/terms-and-conditions"
                      className="text-primary-700 font-semibold hover:underline"
                    >
                      Terms &amp; Conditions
                    </Link>{' '}
                    and{' '}
                    <Link
                      href="/cancellation-policy"
                      className="text-primary-700 font-semibold hover:underline"
                    >
                      Cancellation Policy
                    </Link>
                    .
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-8 bg-primary-50 border border-primary-100 rounded-2xl p-6 flex flex-wrap items-center justify-between gap-4">
              <span className="font-serif text-lg font-semibold text-gray-900">
                Explore Dining &amp; Nearby Stay Guides:
              </span>
              <div className="flex flex-wrap gap-5 text-sm font-semibold">
                <Link
                  href="/packages"
                  className="text-primary-700 hover:text-accent-600 transition-colors"
                >
                  Couple Packages (From ₹8,499) &rarr;
                </Link>
                <Link
                  href="/rooftop-cafe"
                  className="text-primary-700 hover:text-accent-600 transition-colors"
                >
                  100% Pure Veg Rooftop Cafe &rarr;
                </Link>
                <Link
                  href="/stay-near-janki-setu"
                  className="text-primary-700 hover:text-accent-600 transition-colors"
                >
                  Stay Near Janki Setu Guide &rarr;
                </Link>
                <Link
                  href="/stay-near-hemkund-sahib-gurudwara"
                  className="text-primary-700 hover:text-accent-600 transition-colors"
                >
                  Near Hemkund Sahib Gurudwara &rarr;
                </Link>
              </div>
            </div>
          </div>
        </section>

        <FaqSection
          title="Room & Stay FAQs"
          faqs={hotelData.roomFaqs}
          backgroundClassName="bg-surface-container border-t border-outline"
        />
      </main>

      <Footer />
    </div>
  )
}

export default RoomsPage
