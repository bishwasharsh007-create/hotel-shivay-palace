import Image from 'next/image'
import type { ReactElement } from 'react'
import { Star } from 'lucide-react'
import { hotelData } from '@/data/hotel'
import { HeroQuickFinder } from '@/components/HeroQuickFinder'

export const Hero = (): ReactElement => {
  const finderRooms = hotelData.rooms.map((room) => ({
    slug: room.slug,
    name: room.name,
    priceDisplay: room.priceDisplay,
  }))

  return (
    <section
      id="hero"
      className="relative bg-deep-indigo text-on-deep-indigo overflow-hidden"
    >
      <div className="absolute inset-0">
        <Image
          src={hotelData.heroImage}
          alt="Panoramic view of Himalayan hills, Rishikesh valley and Janki Setu from Hotel Shivay Palace"
          fill
          priority
          sizes="100vw"
          className="object-cover object-[70%_30%]"
        />
        <div className="hero-gradient absolute inset-0" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-5 md:px-6 pt-16 pb-20 md:pt-20 md:pb-28 flex flex-col gap-10 md:gap-12">
        <div className="max-w-2xl flex flex-col gap-5 md:gap-6 animate-slide-up">
          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-deep-indigo/70 backdrop-blur-sm border border-accent-light/50 text-accent-light font-label text-label-sm tracking-widest uppercase">
              Muni Ki Reti · 150 m to Janki Setu
            </span>
            <span
              role="status"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-accent-soft text-on-accent"
            >
              <Star className="w-3.5 h-3.5 fill-current" aria-hidden="true" />
              <span className="font-label text-label-md tabular-nums">
                {hotelData.cafe.guestRatingDisplay} on Google
              </span>
            </span>
          </div>

          <h1 className="font-headline text-display-lg-mobile md:text-display-lg text-on-deep-indigo text-balance drop-shadow-sm">
            {hotelData.name}
          </h1>

          <p className="font-body text-body-lg text-on-deep-indigo/95 max-w-prose text-pretty drop-shadow-sm">
            A serene 3-star boutique hotel and signature rooftop cafe in Rishikesh—just a two-minute
            walk from Janki Setu and minutes from Parmarth Niketan Ganga Aarti.
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-2">
            <a
              href="#booking"
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-accent text-on-accent hover:bg-accent-hover transition-colors duration-state-change font-label text-label-lg"
            >
              Book Your Stay
            </a>
            <a
              href="#cafe"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full border border-on-deep-indigo/40 bg-deep-indigo/50 text-on-deep-indigo hover:bg-primary transition-colors duration-state-change font-label text-label-lg"
            >
              Explore Rooftop Cafe
            </a>
          </div>
        </div>

        <HeroQuickFinder rooms={finderRooms} />
      </div>
    </section>
  )
}
