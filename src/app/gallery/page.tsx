import type { Metadata } from 'next'
import Link from 'next/link'
import type { ReactElement } from 'react'
import { Header } from '@/components/Header'
import { GalleryLightbox } from '@/components/GalleryLightbox'
import { Footer } from '@/components/Footer'
import { JsonLd } from '@/components/JsonLd'
import { hotelData } from '@/data/hotel'
import { buildGalleryPageSchema } from '@/lib/schema'
import { buildPageMetadata } from '@/lib/metadata'

export const metadata: Metadata = buildPageMetadata({
  title: 'Hotel Photos: Rooms & Rooftop Cafe | Hotel Shivay Palace',
  description:
    'View real photos of our AC rooms, 100% Pure Veg Rooftop Cafe, reception, and Himalayan views near Janki Setu in Muni Ki Reti, Rishikesh.',
  path: '/gallery',
  ogTitle: 'Hotel Photos: Rooms & Rooftop Cafe | Hotel Shivay Palace',
  ogDescription:
    'Visual tour of rooms, 100% Pure Veg rooftop cafe, reception, and surroundings at Hotel Shivay Palace.',
})

const GalleryPage = (): ReactElement => {
  const schema = buildGalleryPageSchema()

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
              <span className="text-white">Gallery</span>
            </nav>
            <p className="text-accent-400 font-semibold tracking-wider uppercase mb-3">
              Visual Tour
            </p>
            <h1 className="font-serif text-3xl md:text-5xl font-bold mb-4">
              Hotel Shivay Palace Photos: Rooms &amp; Pure Veg Rooftop Cafe
            </h1>
            <p className="text-white/80 max-w-2xl text-lg">
              Filter by rooms, rooftop cafe, reception, and scenic surroundings in
              Muni Ki Reti, Rishikesh.
            </p>
          </div>
        </section>

        <section className="section-padding bg-gray-50">
          <div className="container-custom">
            <h2 className="font-serif text-2xl md:text-3xl font-bold text-gray-900 mb-8 text-center">
              Rooms, Pure Veg Rooftop Cafe &amp; Property Views
            </h2>
            <GalleryLightbox
              images={hotelData.galleryImages}
              filters={hotelData.galleryFilters}
              enableFilters={true}
            />

            <div className="text-center mt-12">
              <Link href="/contact#booking" className="btn-primary inline-block">
                Enquire About Your Stay
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}

export default GalleryPage
