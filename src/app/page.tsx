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
import { Contact } from '@/components/Contact'
import { Footer } from '@/components/Footer'
import { JsonLd } from '@/components/JsonLd'
import { buildHotelSchemaGraph } from '@/lib/schema'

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
        <Contact />
      </main>
      <Footer />
    </div>
  )
}

export default HomePage
