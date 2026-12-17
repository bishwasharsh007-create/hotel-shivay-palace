import { Suspense } from 'react'
import type { ReactElement } from 'react'
import { Phone, Mail, MapPin, MessageCircle } from 'lucide-react'
import { hotelData } from '@/data/hotel'
import { BookingForm } from '@/components/BookingForm'
import { TrackedLink } from '@/components/TrackedLink'

export interface ContactProps {
  sourceLabel?: string
}

export const Contact = ({ sourceLabel = 'Homepage' }: ContactProps): ReactElement => {
  const roomOptions = hotelData.rooms.map((room) => ({
    slug: room.slug,
    name: room.name,
    priceDisplay: room.priceDisplay,
  }))

  return (
    <section id="booking" className="bg-surface-container py-section-sm md:py-section-lg scroll-mt-20">
      <div
        id="contact"
        className="max-w-7xl mx-auto px-5 md:px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
      >
        <div className="lg:col-span-7 bg-surface-elevated border border-outline rounded-xl p-6 md:p-8 flex flex-col gap-6">
          <div className="flex flex-col gap-1.5">
            <span className="font-label text-label-md text-pine uppercase tracking-widest">
              Direct Reservation Enquiry
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-primary">
              Plan Your Stay at {hotelData.name}
            </h2>
            <p className="font-body text-body-md text-muted">
              Submit your stay dates below to send a booking enquiry directly to our reception team—no
              third-party booking fees.
            </p>
          </div>

          <Suspense
            fallback={
              <div className="py-6 text-body-md text-muted">
                Loading booking enquiry form...
              </div>
            }
          >
            <BookingForm
              roomOptions={roomOptions}
              phoneDisplay={hotelData.phoneDisplay}
              phoneHref={hotelData.phoneHref}
              whatsappBaseUrl={hotelData.whatsappBaseUrl}
              sourceLabel={sourceLabel}
            />
          </Suspense>
        </div>

        <aside className="lg:col-span-5 bg-deep-indigo text-on-deep-indigo rounded-xl p-6 md:p-8 flex flex-col gap-6">
          <div className="flex flex-col gap-2">
            <span className="font-label text-label-md text-accent-light uppercase tracking-widest">
              24-Hour Concierge
            </span>
            <h3 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-deep-indigo">
              Speak With Our Front Desk
            </h3>
            <p className="font-body text-body-md text-muted-on-dark">
              Direct assistance for family rooms, yoga retreat stays, Dehradun Airport transfers,
              and rooftop reservations.
            </p>
          </div>

          <div className="flex flex-col gap-4 border-y border-on-deep-indigo/15 py-5">
            <TrackedLink
              href={hotelData.phoneHref}
              eventName="phone_click"
              eventParams={{ placement: 'contact' }}
              className="flex items-center gap-3 text-on-deep-indigo hover:text-accent-light transition-colors duration-state-change"
            >
              <Phone className="w-5 h-5 text-accent-light shrink-0" aria-hidden="true" />
              <div>
                <span className="block font-label text-label-sm text-muted-on-dark uppercase">
                  Phone &amp; WhatsApp
                </span>
                <span className="font-title text-title-lg tabular-nums">
                  {hotelData.phoneDisplay}
                </span>
              </div>
            </TrackedLink>

            <a
              href={hotelData.emailHref}
              className="flex items-center gap-3 text-on-deep-indigo hover:text-accent-light transition-colors duration-state-change"
            >
              <Mail className="w-5 h-5 text-accent-light shrink-0" aria-hidden="true" />
              <div>
                <span className="block font-label text-label-sm text-muted-on-dark uppercase">
                  Email
                </span>
                <span className="font-body text-body-lg break-all">{hotelData.email}</span>
              </div>
            </a>

            <div className="flex items-start gap-3">
              <MapPin className="w-5 h-5 text-accent-light shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <span className="block font-label text-label-sm text-muted-on-dark uppercase">
                  Address
                </span>
                <address className="font-body text-body-md text-muted-on-dark not-italic">
                  {hotelData.address.full}
                </address>
              </div>
            </div>
          </div>

          <div className="rounded-lg bg-primary/70 border border-accent-light/30 p-4 flex flex-col gap-2">
            <span className="font-label text-label-md text-accent-light">
              Same-Day Booking?
            </span>
            <p className="font-body text-body-md text-muted-on-dark">
              Arriving in Rishikesh today? Call{' '}
              <TrackedLink
                href={hotelData.phoneHref}
                eventName="phone_click"
                eventParams={{ placement: 'contact' }}
                className="text-on-deep-indigo underline hover:text-accent-light tabular-nums"
              >
                {hotelData.phoneDisplay}
              </TrackedLink>{' '}
              for instant room confirmation.
            </p>
          </div>

          <TrackedLink
            href={hotelData.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            eventName="whatsapp_click"
            eventParams={{ placement: 'contact' }}
            className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-accent text-on-accent hover:bg-accent-hover transition-colors duration-state-change font-label text-label-lg"
          >
            <MessageCircle className="w-5 h-5" aria-hidden="true" />
            <span>Chat Directly on WhatsApp</span>
          </TrackedLink>
        </aside>
      </div>
    </section>
  )
}
