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
import { HOME_FAQS, hotelData } from '@/data/hotel'
import { buildHotelSchemaGraph } from '@/lib/schema'
import { buildPageMetadata } from '@/lib/metadata'

export const metadata: Metadata = buildPageMetadata({
  title: 'Hotel Shivay Palace | 3-Star Hotel Near Janki Setu & Parmarth Niketan, Rishikesh',
  description: hotelData.description,
  path: '/',
  ogTitle: 'Hotel Shivay Palace | 3-Star Hotel Near Janki Setu, Rishikesh',
  ogDescription: hotelData.description,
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
        <Rooms />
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
