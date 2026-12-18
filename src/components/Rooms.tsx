import Image from 'next/image'
import Link from 'next/link'
import type { ReactElement } from 'react'
import { ArrowRight, Check } from 'lucide-react'
import { TrackedLink } from '@/components/TrackedLink'
import { hotelData } from '@/data/hotel'

export interface RoomsProps {
  enquireTarget?: 'home' | 'contact'
  showViewAllLink?: boolean
  sourcePage?: string
  heading?: string
}

const roomFooterNotes: Record<string, string> = {
  'standard-room': 'Indicative tariff',
  'deluxe-room': 'Most popular for families',
  'premium-room': 'Indicative tariff',
  'premium-with-window': 'Favorite for couples & longer stays',
}

export const Rooms = ({
  enquireTarget = 'home',
  showViewAllLink = true,
  sourcePage,
  heading = 'AC Rooms & Nightly Tariffs',
}: RoomsProps): ReactElement => {
  return (
    <section id="rooms" className="bg-surface-container py-section-sm md:py-section-lg border-b border-outline">
      <div className="max-w-7xl mx-auto px-5 md:px-6 flex flex-col gap-8 md:gap-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 md:gap-6">
          <div className="flex flex-col gap-2 max-w-2xl">
            <span className="font-label text-label-md text-pine uppercase tracking-widest">
              Accommodations
            </span>
            <h2 className="font-headline text-display-md-mobile md:text-display-md text-primary text-balance">
              {heading}
            </h2>
            <p className="font-body text-body-lg text-muted text-pretty">
              Four calm room categories designed for families, couples, and solo spiritual travelers.
            </p>
          </div>

          {showViewAllLink && (
            <Link
              href="/rooms"
              className="font-label text-label-lg text-primary hover:text-accent transition-colors duration-state-change inline-flex items-center gap-1.5 shrink-0"
            >
              <span>Compare All Rooms</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 items-stretch">
          {hotelData.rooms.map((room) => {
            const enquireHref =
              enquireTarget === 'contact'
                ? `/contact?room=${room.slug}#booking`
                : `/?room=${room.slug}#booking`
            const isWindowHighlight = room.slug === 'premium-with-window'

            return (
              <article
                key={room.slug}
                className="bg-surface-elevated border border-outline rounded-lg overflow-hidden flex flex-col justify-between h-full card-hover"
              >
                <div>
                  <div className="relative h-60 md:h-64 overflow-hidden">
                    <Image
                      src={room.image}
                      alt={`${room.name} at Hotel Shivay Palace Rishikesh`}
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-cover"
                    />
                    <span
                      className={`absolute top-4 left-4 inline-flex items-center gap-1.5 px-3 py-1 rounded-full font-label text-label-md ${
                        isWindowHighlight
                          ? 'bg-accent-soft text-on-accent'
                          : 'bg-surface-elevated/95 text-primary border border-outline'
                      }`}
                    >
                      {isWindowHighlight ? `${room.capacity} · Mountain View` : room.capacity}
                    </span>
                  </div>

                  <div className="p-6 flex flex-col gap-4">
                    <div className="flex items-baseline justify-between gap-4">
                      <h3 className="font-headline text-headline-md text-primary">
                        {room.name}
                      </h3>
                      <div className="text-right shrink-0">
                        <span className="font-title text-title-lg text-primary tabular-nums">
                          ₹{room.priceDisplay}
                        </span>
                        <span className="font-body text-body-md text-muted"> / night</span>
                      </div>
                    </div>

                    <p className="font-label text-label-md text-muted">
                      {room.bedType} · {room.tvSpec} · {room.view}
                    </p>

                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
                      {room.features.map((feature, idx) => (
                        <li
                          key={feature}
                          className={`flex items-center gap-2 font-body text-body-md text-on-surface-elevated ${
                            idx === room.features.length - 1 ? 'sm:col-span-2' : ''
                          }`}
                        >
                          <Check className="w-4 h-4 text-pine flex-shrink-0" aria-hidden="true" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <footer className="px-6 py-4 border-t border-outline flex items-center justify-between gap-4 bg-surface">
                  <span className="font-body text-body-md text-muted">
                    {roomFooterNotes[room.slug] ?? 'Indicative tariff'}
                  </span>
                  <TrackedLink
                    href={enquireHref}
                    eventName="room_enquire_click"
                    eventParams={{
                      room_slug: room.slug,
                      source_page: sourcePage ?? (enquireTarget === 'contact' ? '/rooms' : '/'),
                    }}
                    className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-primary text-on-primary hover:bg-deep-indigo transition-colors duration-state-change font-label text-label-lg shrink-0"
                  >
                    Enquire for Room
                  </TrackedLink>
                </footer>
              </article>
            )
          })}
        </div>

        {showViewAllLink && (
          <div className="bg-surface-elevated border border-outline rounded-xl px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <p className="font-body text-body-md text-on-surface">
              <strong className="font-title text-primary">Planning a Couple Getaway?</strong>{' '}
              Bundle AC stay, daily 100% Pure Veg breakfast &amp; dinner, and a rented scooty from
              ₹8,499/couple.
            </p>
            <Link
              href="/packages"
              className="font-label text-label-lg text-pine hover:text-primary transition-colors duration-state-change inline-flex items-center gap-1.5 shrink-0"
            >
              <span>Explore Couple Packages</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        )}
      </div>
    </section>
  )
}
