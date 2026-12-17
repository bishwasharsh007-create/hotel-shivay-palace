import type { ReactElement } from 'react'
import {
  Wifi,
  Car,
  ConciergeBell,
  ShieldCheck,
  Clock,
  Wind,
  Tv,
  Droplets,
  Coffee,
  Luggage,
  Compass,
  Sparkles,
} from 'lucide-react'

const amenities = [
  { icon: Coffee, title: 'Rooftop Cafe', highlight: true },
  { icon: Car, title: 'Parking Facility' },
  { icon: ConciergeBell, title: 'In-Room Service' },
  { icon: Wifi, title: 'Free High-Speed Wi-Fi' },
  { icon: Wind, title: 'Air Conditioning' },
  { icon: Droplets, title: 'Hot Water 24/7' },
  { icon: ShieldCheck, title: '24/7 Security' },
  { icon: Clock, title: '24-Hour Reception' },
  { icon: Sparkles, title: 'Daily Housekeeping' },
  { icon: Tv, title: 'LED TV' },
  { icon: Luggage, title: 'Luggage Storage' },
  { icon: Compass, title: 'Travel Assistance' },
]

export const Amenities = (): ReactElement => {
  return (
    <section id="amenities" className="bg-surface-container py-section-sm md:py-section-lg border-b border-outline">
      <div className="max-w-7xl mx-auto px-5 md:px-6 flex flex-col gap-8 md:gap-10">
        <div className="max-w-2xl flex flex-col gap-2">
          <span className="font-label text-label-md text-pine uppercase tracking-widest">
            Hotel Facilities
          </span>
          <h2 className="font-headline text-display-md-mobile md:text-display-md text-primary text-balance">
            12 Essential Amenities
          </h2>
          <p className="font-body text-body-lg text-muted text-pretty">
            Every detail arranged for a calm, reliable stay in Rishikesh.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {amenities.map((amenity) =>
            amenity.highlight ? (
              <div
                key={amenity.title}
                className="bg-surface-elevated border border-accent rounded-md p-5 flex items-center justify-between gap-3"
              >
                <div className="flex items-center gap-3.5">
                  <amenity.icon className="w-5 h-5 text-accent shrink-0" aria-hidden="true" />
                  <span className="font-title text-title-md text-primary">
                    {amenity.title}
                  </span>
                </div>
                <span className="px-2.5 py-0.5 rounded-full bg-accent-soft text-on-accent font-label text-label-sm shrink-0">
                  Signature
                </span>
              </div>
            ) : (
              <div
                key={amenity.title}
                className="bg-surface-elevated border border-outline rounded-md p-5 flex items-center gap-3.5"
              >
                <amenity.icon className="w-5 h-5 text-primary shrink-0" aria-hidden="true" />
                <span className="font-title text-title-md text-primary">
                  {amenity.title}
                </span>
              </div>
            )
          )}
        </div>
      </div>
    </section>
  )
}
