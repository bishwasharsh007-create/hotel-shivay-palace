import type { Metadata } from 'next'
import Link from 'next/link'
import type { ReactElement } from 'react'
import { Navigation } from 'lucide-react'
import { Header } from '@/components/Header'
import { Contact } from '@/components/Contact'
import { Footer } from '@/components/Footer'
import { JsonLd } from '@/components/JsonLd'
import { TrackedLink } from '@/components/TrackedLink'
import { LANDMARKS, TRANSIT_HUBS, hotelData } from '@/data/hotel'
import { buildContactPageSchema } from '@/lib/schema'
import { buildPageMetadata } from '@/lib/metadata'

export const metadata: Metadata = buildPageMetadata({
  title: `Contact & Directions Near Janki Setu | ${hotelData.name}`,
  description:
    'Book your stay or get directions to Hotel Shivay Palace, behind Shri Kailash Aashram, near Janki Setu, Muni Ki Reti, Rishikesh 249137. Call or WhatsApp +91 80066 17733.',
  path: '/contact',
  ogTitle: `Contact & Directions | ${hotelData.name} Rishikesh`,
  ogDescription:
    'Direct WhatsApp booking, phone support, address, and landmark distances in Rishikesh.',
})

const ContactPage = (): ReactElement => {
  const schema = buildContactPageSchema()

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
              <span className="text-white">Contact</span>
            </nav>
            <p className="text-accent-400 font-semibold tracking-wider uppercase mb-3">
              Reservations &amp; Location
            </p>
            <h1 className="font-serif text-3xl md:text-5xl font-bold mb-4">
              Contact &amp; Directions in Rishikesh
            </h1>
            <p className="text-white/80 max-w-2xl text-lg">
              Send your booking enquiry directly on WhatsApp, call our 24x7 desk at{' '}
              {hotelData.phoneDisplay}, or plan your route to Janki Setu, Muni Ki Reti.
            </p>
          </div>
        </section>

        <Contact sourceLabel="Contact Page" />

        <section id="directions" className="section-padding bg-white scroll-mt-20">
          <div className="container-custom">
            <div className="text-center mb-12">
              <p className="text-accent-600 font-semibold tracking-wider uppercase mb-3">
                Getting Here
              </p>
              <h2 className="font-serif text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                Map &amp; Nearby Landmarks
              </h2>
              <p className="text-gray-600 max-w-2xl mx-auto">
                {hotelData.address.full}
              </p>
            </div>

            <div className="grid lg:grid-cols-2 gap-10 items-start">
              <div className="overflow-x-auto rounded-2xl border border-gray-200 shadow-sm">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-primary-900 text-white text-sm">
                      <th className="p-4 font-semibold">Landmark / Transit Hub</th>
                      <th className="p-4 font-semibold">Distance</th>
                      <th className="p-4 font-semibold">Travel Time</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100 text-sm text-gray-700">
                    {LANDMARKS.map((place) => (
                      <tr key={place.name} className="hover:bg-gray-50 transition-colors">
                        <td className="p-4 font-medium text-gray-900">
                          {place.name}
                          <span className="block text-xs text-gray-500">
                            {place.bank === 'west-bank-muni-ki-reti'
                              ? 'Muni Ki Reti (Car accessible)'
                              : 'Swarg Ashram (Walk via Janki Setu)'}
                          </span>
                        </td>
                        <td className="p-4">{place.distance}</td>
                        <td className="p-4">{place.time}</td>
                      </tr>
                    ))}
                    {TRANSIT_HUBS.map((hub) => (
                      <tr key={hub.name} className="hover:bg-gray-50 transition-colors">
                        <td className="p-4 font-medium text-gray-900">{hub.name}</td>
                        <td className="p-4">{hub.distance}</td>
                        <td className="p-4">{hub.time}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div>
                <div className="aspect-[4/3] rounded-2xl overflow-hidden shadow-lg bg-gray-200">
                  <iframe
                    src={hotelData.googleMapsEmbedUrl}
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="strict-origin-when-cross-origin"
                    title="Hotel Shivay Palace Location Map"
                    className="w-full h-full"
                  />
                </div>
                <div className="mt-4 flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
                  <TrackedLink
                    href={hotelData.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    eventName="directions_click"
                    eventParams={{ source_page: '/contact' }}
                    className="inline-flex items-center gap-2 text-primary-700 font-semibold hover:text-accent-600 transition-colors"
                  >
                    <Navigation className="w-4 h-4" />
                    Open in Google Maps
                  </TrackedLink>
                  <Link
                    href="/stay-near-janki-setu"
                    className="text-sm font-semibold text-primary-700 hover:text-accent-600 transition-colors"
                  >
                    Stay Near Janki Setu →
                  </Link>
                  <Link
                    href="/rishikesh-travel-guide"
                    className="text-sm font-semibold text-primary-700 hover:text-accent-600 transition-colors"
                  >
                    Rishikesh Travel Guide →
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}

export default ContactPage
