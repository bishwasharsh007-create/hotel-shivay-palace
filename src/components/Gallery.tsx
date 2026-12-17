import Link from 'next/link'
import type { ReactElement } from 'react'
import { ArrowRight } from 'lucide-react'
import { hotelData } from '@/data/hotel'
import { GalleryLightbox } from '@/components/GalleryLightbox'

export const Gallery = (): ReactElement => {
  return (
    <section id="gallery" className="bg-surface py-section-sm md:py-section-lg border-b border-outline">
      <div className="max-w-7xl mx-auto px-5 md:px-6 flex flex-col gap-8 md:gap-10">
        <GalleryLightbox
          images={hotelData.galleryImages}
          filters={hotelData.galleryFilters}
          enableFilters={true}
          variant="home-bento"
          headerTitle="Spaces of Calm & Warmth"
          headerEyebrow="Visual Gallery"
        />

        <div className="flex justify-center">
          <Link
            href="/gallery"
            className="inline-flex items-center gap-2 font-label text-label-lg text-primary hover:text-accent transition-colors duration-state-change"
          >
            <span>Explore Full Photo Gallery</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  )
}
