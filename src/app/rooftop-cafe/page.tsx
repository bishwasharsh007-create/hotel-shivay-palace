import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import type { ReactElement } from 'react'
import { Sunset, Mountain, Music, Utensils, MessageCircle, Star, Clock } from 'lucide-react'
import { Header } from '@/components/Header'
import { FaqSection } from '@/components/FaqSection'
import { Footer } from '@/components/Footer'
import { JsonLd } from '@/components/JsonLd'
import { TrackedLink } from '@/components/TrackedLink'
import { hotelData } from '@/data/hotel'
import { buildCafePageSchema } from '@/lib/schema'
import { buildPageMetadata } from '@/lib/metadata'

export const metadata: Metadata = buildPageMetadata({
  title: `Rooftop Cafe in Rishikesh Near Janki Setu | ${hotelData.name}`,
  description:
    'Visit the signature Rooftop Cafe at Hotel Shivay Palace in Rishikesh. Open 7:00 AM to 11:00 PM last order with 50+ menu items and panoramic Himalayan & Ganges valley views.',
  path: '/rooftop-cafe',
  ogTitle: `Rooftop Cafe in Rishikesh | ${hotelData.name}`,
  ogDescription:
    'Sunset dining with Himalayan and Ganges valley views near Janki Setu, Rishikesh.',
})

const highlightIcons = [Sunset, Mountain, Utensils, Music]

const RooftopCafePage = (): ReactElement => {
  const schema = buildCafePageSchema()

  return (
    <div className="min-h-screen bg-white flex flex-col">
      <JsonLd data={schema} />
      <Header />

      <main className="flex-1">
        <section className="relative pt-28 pb-20 px-4 md:px-8 overflow-hidden text-white">
          <div className="absolute inset-0">
            <Image
              src={hotelData.cafe.backgroundImage}
              alt="Hotel Shivay Palace Rooftop Cafe sunset dining in Rishikesh"
              fill
              priority
              sizes="100vw"
              className="object-cover"
            />
            <div className="cafe-gradient absolute inset-0" />
          </div>

          <div className="relative z-10 container-custom">
            <nav aria-label="Breadcrumb" className="text-sm text-white/70 mb-4">
              <Link href="/" className="hover:text-accent-400 transition-colors">
                Home
              </Link>
              <span className="mx-2">/</span>
              <span className="text-white">Rooftop Cafe</span>
            </nav>

            <div className="flex items-center gap-2 mb-3">
              <Star className="w-5 h-5 text-accent-400 fill-accent-400" />
              <p className="text-accent-400 font-semibold tracking-wider uppercase">
                Signature Dining Experience
              </p>
            </div>
            <h1 className="font-serif text-3xl md:text-5xl font-bold mb-6 max-w-3xl leading-tight">
              Rooftop Cafe in Rishikesh: Himalayan &amp; Ganges Views
            </h1>
            <p className="text-white/90 text-lg max-w-3xl mb-8 leading-relaxed">
              Perched atop {hotelData.name} near Janki Setu in Muni Ki Reti, our rooftop cafe
              welcomes both resident guests and visitors for morning chai, Himalayan meals, and
              golden-hour dinners under the stars.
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
                <MessageCircle className="w-5 h-5" />
                Reserve a Table on WhatsApp
              </TrackedLink>
              <Link href="/contact#booking" className="btn-outline inline-flex items-center gap-2">
                Book a Stay + Cafe Visit
              </Link>
            </div>

            <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-6 bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20">
              <div>
                <p className="text-2xl md:text-3xl font-bold text-accent-400">
                  {hotelData.cafe.opensDisplay}
                </p>
                <p className="text-white/80 text-sm">Opens Daily</p>
              </div>
              <div>
                <p className="text-2xl md:text-3xl font-bold text-accent-400">
                  {hotelData.cafe.lastOrderDisplay}
                </p>
                <p className="text-white/80 text-sm">Last Order</p>
              </div>
              <div>
                <p className="text-2xl md:text-3xl font-bold text-accent-400">
                  {hotelData.cafe.menuItemsCount}
                </p>
                <p className="text-white/80 text-sm">Menu Items</p>
              </div>
              <div>
                <p className="text-2xl md:text-3xl font-bold text-accent-400">
                  150 m
                </p>
                <p className="text-white/80 text-sm">From Janki Setu</p>
              </div>
            </div>
          </div>
        </section>

        <section className="section-padding bg-white">
          <div className="container-custom">
            <div className="text-center mb-12">
              <p className="text-accent-600 font-semibold tracking-wider uppercase mb-3">
                Menu &amp; Atmosphere
              </p>
              <h2 className="font-serif text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                What Awaits at Our Rooftop Terrace
              </h2>
              <p className="text-gray-600 max-w-2xl mx-auto">
                Freshly cooked regional flavors and multi-cuisine favorites served in a calm,
                open-air mountain setting.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              {hotelData.cafe.cuisineHighlights.map((item, index) => {
                const IconComponent = highlightIcons[index] ?? Utensils
                return (
                  <div
                    key={item.title}
                    className="bg-gray-50 rounded-2xl p-6 border border-gray-100 flex items-start gap-4"
                  >
                    <div className="w-12 h-12 rounded-xl bg-cafe-100 flex items-center justify-center flex-shrink-0">
                      <IconComponent className="w-6 h-6 text-cafe-700" />
                    </div>
                    <div>
                      <h3 className="font-serif text-xl font-bold text-gray-900 mb-2">
                        {item.title}
                      </h3>
                      <p className="text-gray-600 leading-relaxed">{item.description}</p>
                    </div>
                  </div>
                )
              })}
            </div>

            <div className="mt-12 bg-cafe-900 text-white rounded-2xl p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
              <div className="flex items-start gap-4">
                <Clock className="w-7 h-7 text-accent-400 flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-serif text-2xl font-bold mb-1">
                    Planning an Evening Visit or Group Table?
                  </h3>
                  <p className="text-white/80 text-sm">
                    Open daily {hotelData.cafe.opensDisplay} – {hotelData.cafe.lastOrderDisplay} at{' '}
                    {hotelData.address.full}.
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
                <MessageCircle className="w-5 h-5" />
                Reserve on WhatsApp
              </TrackedLink>
            </div>
          </div>
        </section>

        <FaqSection
          title="Rooftop Cafe FAQs"
          faqs={hotelData.cafeFaqs}
          backgroundClassName="bg-gray-50"
        />
      </main>

      <Footer />
    </div>
  )
}

export default RooftopCafePage
