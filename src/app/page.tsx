import type { Metadata } from 'next'
import type { ReactElement } from 'react'
import { Header } from '@/components/Header'
import { Hero } from '@/components/Hero'
import { About } from '@/components/About'
import { Rooms } from '@/components/Rooms'
import { RooftopCafe } from '@/components/RooftopCafe'
import { Amenities } from '@/components/Amenities'
import { Gallery } from '@/components/Gallery'
import { Location } from '@/components/Location'
import { Testimonials } from '@/components/Testimonials'
import { FaqSection } from '@/components/FaqSection'
import { Contact } from '@/components/Contact'
import { Footer } from '@/components/Footer'
import { JsonLd } from '@/components/JsonLd'
import { HOME_FAQS } from '@/data/hotel'
import { buildHotelSchemaGraph } from '@/lib/schema'
import { buildPageMetadata } from '@/lib/metadata'

const homeDescription =
  '3-star boutique hotel in Muni Ki Reti near Janki Setu Parking (220 m). AC rooms from ₹2,399, 100% Pure Veg Rooftop Cafe & walk to Swarg Ashram.'

export const metadata: Metadata = buildPageMetadata({
  title: 'Hotel Shivay Palace | 3-Star Hotel in Muni Ki Reti, Rishikesh',
  description: homeDescription,
  path: '/',
  ogTitle: 'Hotel Shivay Palace | 3-Star Hotel in Muni Ki Reti, Rishikesh',
  ogDescription: homeDescription,
})

const HomePage = (): ReactElement => {
  const schemaGraph = buildHotelSchemaGraph()

  return (
    <div className="min-h-screen flex flex-col bg-surface">
      <JsonLd data={schemaGraph} />
      <Header />
      <main className="flex-1">
        <Hero />
        <About />
        <Rooms heading="AC Rooms & Nightly Tariffs in Muni Ki Reti" />
        <RooftopCafe />
        <Gallery />
        <Amenities />
        <Location />
        <Testimonials />
        <FaqSection
          kicker="Quick Answers"
          title="Stay, Parking & Sightseeing FAQs"
          faqs={HOME_FAQS}
          backgroundClassName="bg-surface border-b border-outline"
        />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}

export default HomePage
