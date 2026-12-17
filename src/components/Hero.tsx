import Image from 'next/image'
import type { ReactElement } from 'react'
import { Star, Car, Leaf, Footprints } from 'lucide-react'
import { hotelData } from '@/data/hotel'
import { HeroQuickFinder } from '@/components/HeroQuickFinder'

const trustChips = [
  { icon: Car, label: '3-Min Walk to Janki Setu Parking' },
  { icon: Leaf, label: '100% Pure Veg Rooftop Cafe' },
  { icon: Footprints, label: 'Walk to Parmarth Niketan' },
]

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
        <div className="max-w-3xl flex flex-col gap-5 md:gap-6 animate-slide-up">
          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-deep-indigo/75 backdrop-blur-sm border border-accent-light/50 text-accent-light font-label text-label-sm tracking-widest uppercase">
              {hotelData.name} · Muni Ki Reti, Rishikesh
            </span>
            <span
              role="status"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-accent-soft text-on-accent"
            >
              <Star className="w-3.5 h-3.5 fill-current" aria-hidden="true" />
              <span className="font-label text-label-md tabular-nums">
                {hotelData.rating.ratingValue} rating on {hotelData.rating.ratingSource} ({hotelData.rating.reviewCount} reviews)
              </span>
            </span>
          </div>

          <h1 className="font-headline text-display-lg-mobile md:text-display-lg text-on-deep-indigo text-balance drop-shadow-sm">
            3-Star Boutique Hotel &amp; Pure Veg Rooftop Cafe in Muni Ki Reti, Rishikesh
          </h1>

          <p className="font-body text-body-lg text-on-deep-indigo/95 max-w-prose text-pretty drop-shadow-sm">
            Car-accessible comfort on the peaceful Muni Ki Reti bank—3 minutes from Janki Setu
            Parking, steps from Shri Kailash Ashram, with AC rooms from ₹2,399 and a 100% Pure Veg
            Rooftop Cafe.
          </p>

          <div className="flex flex-wrap items-center gap-2.5">
            {trustChips.map((chip) => (
              <span
                key={chip.label}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-deep-indigo/70 backdrop-blur-sm border border-on-deep-indigo/25 font-label text-label-md text-on-deep-indigo"
              >
                <chip.icon className="w-3.5 h-3.5 text-accent-light" aria-hidden="true" />
                <span>{chip.label}</span>
              </span>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-4 pt-1">
            <a
              href="#booking"
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-accent text-on-accent hover:bg-accent-hover transition-colors duration-state-change font-label text-label-lg"
            >
              Book Your Stay
            </a>
            <a
              href="#cafe"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full border border-on-deep-indigo/40 bg-deep-indigo/55 text-on-deep-indigo hover:bg-primary transition-colors duration-state-change font-label text-label-lg"
            >
              Explore Pure Veg Rooftop Cafe
            </a>
          </div>
        </div>

        <HeroQuickFinder rooms={finderRooms} />
      </div>
    </section>
  )
}
