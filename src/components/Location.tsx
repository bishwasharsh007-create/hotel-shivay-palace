import Link from 'next/link'
import type { ReactElement } from 'react'
import { Navigation, Car, Footprints, Train } from 'lucide-react'
import { TrackedLink } from '@/components/TrackedLink'
import { LANDMARKS, TRANSIT_HUBS, hotelData } from '@/data/hotel'

const westBankLandmarks = LANDMARKS.filter(
  (landmark) => landmark.bank === 'west-bank-muni-ki-reti'
)

const eastBankLandmarks = LANDMARKS.filter(
  (landmark) => landmark.bank === 'east-bank-swarg-ashram'
)

export const Location = (): ReactElement => {
  return (
    <section
      id="location"
      className="bg-surface py-section-sm md:py-section-lg border-b border-outline"
    >
      <div className="max-w-7xl mx-auto px-5 md:px-6 flex flex-col gap-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-6 flex flex-col gap-5">
            <span className="font-label text-label-md text-pine uppercase tracking-widest">
              Location &amp; Proximity
            </span>
            <h2 className="font-headline text-display-md-mobile md:text-display-md text-primary text-balance">
              Steps from Janki Setu &amp; the Sacred Ganga
            </h2>
            <address className="font-body text-body-lg text-on-surface not-italic text-pretty">
              {hotelData.address.full}
            </address>

            <p className="font-body text-body-md text-muted text-pretty">
              Same-side car arrival in Muni Ki Reti with direct pedestrian bridge access across
              Janki Setu to Parmarth Niketan, Gita Bhawan, and Swarg Ashram.
            </p>

            <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
              <TrackedLink
                href={hotelData.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                eventName="directions_click"
                eventParams={{ source_page: '/' }}
                className="inline-flex items-center gap-2 font-label text-label-lg text-primary hover:text-accent transition-colors duration-state-change"
              >
                <Navigation className="w-4 h-4" aria-hidden="true" />
                <span>Get Directions on Google Maps</span>
              </TrackedLink>
              <Link
                href="/stay-near-janki-setu"
                className="font-label text-label-lg text-pine hover:text-primary transition-colors duration-state-change"
              >
                Janki Setu Stay Guide →
              </Link>
              <Link
                href="/rishikesh-travel-guide"
                className="font-label text-label-lg text-pine hover:text-primary transition-colors duration-state-change"
              >
                Rishikesh Travel Guide →
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative z-0 rounded-xl overflow-hidden border border-outline bg-surface-elevated aspect-[4/3]">
              <iframe
                src={hotelData.googleMapsEmbedUrl}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="strict-origin-when-cross-origin"
                title="Hotel Shivay Palace Location Map"
                className="w-full h-full relative z-0"
              />
              <div className="absolute bottom-3 left-3 right-3 sm:bottom-4 sm:left-4 sm:right-4 z-10 bg-surface-elevated/95 backdrop-blur-sm border border-outline rounded-lg p-3.5 sm:p-4 flex items-center justify-between gap-4">
                <div>
                  <span className="block font-title text-title-md text-primary">
                    {hotelData.name}
                  </span>
                  <span className="font-body text-body-md text-muted">
                    Behind Shri Kailash Aashram · PIN {hotelData.address.postalCode}
                  </span>
                </div>
                <TrackedLink
                  href={hotelData.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  eventName="directions_click"
                  eventParams={{ source_page: '/' }}
                  className="px-4 py-2 rounded-full bg-primary text-on-primary font-label text-label-md hover:bg-deep-indigo transition-colors duration-state-change shrink-0"
                >
                  Open Map
                </TrackedLink>
              </div>
            </div>
          </div>
        </div>

        {/* Verified 13-Landmark 2-Column Spatial Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-surface-container border border-outline rounded-xl p-6 flex flex-col gap-4">
            <div className="flex items-center gap-2.5">
              <Car className="w-5 h-5 text-pine shrink-0" aria-hidden="true" />
              <div>
                <h3 className="font-headline text-headline-md text-primary">
                  Same Side — Muni Ki Reti (Car Accessible)
                </h3>
                <p className="font-body text-body-md text-muted">
                  Direct road access on the West Bank near Janki Setu Parking
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {westBankLandmarks.map((landmark) => (
                <div
                  key={landmark.name}
                  className="bg-surface-elevated border border-outline rounded-md px-4 py-3 flex flex-col gap-0.5"
                >
                  <span className="font-title text-title-md text-primary">{landmark.name}</span>
                  <span className="font-label text-label-md text-pine tabular-nums">
                    {landmark.distance} · {landmark.time}
                  </span>
                  {landmark.driveNote && (
                    <span className="font-body text-label-md text-muted tabular-nums">
                      ({landmark.driveNote})
                    </span>
                  )}
                </div>
              ))}
            </div>
          </div>

          <div className="bg-surface-container border border-outline rounded-xl p-6 flex flex-col gap-4">
            <div className="flex items-center gap-2.5">
              <Footprints className="w-5 h-5 text-accent-hover shrink-0" aria-hidden="true" />
              <div>
                <h3 className="font-headline text-headline-md text-primary">
                  Walk Across Janki Setu — Swarg Ashram Side
                </h3>
                <p className="font-body text-body-md text-muted">
                  Pedestrian river-bridge walk across the Ganga to East Bank ashrams
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {eastBankLandmarks.map((landmark) => (
                <div
                  key={landmark.name}
                  className="bg-surface-elevated border border-outline rounded-md px-4 py-3 flex flex-col gap-0.5"
                >
                  <span className="font-title text-title-md text-primary">{landmark.name}</span>
                  <span className="font-label text-label-md text-pine tabular-nums">
                    {landmark.distance} · {landmark.time}
                  </span>
                  {landmark.note && (
                    <span className="font-body text-label-md text-muted">
                      {landmark.note}
                    </span>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Transit Hubs & Ghat Strip */}
        <div className="bg-surface-elevated border border-outline rounded-xl p-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <Train className="w-5 h-5 text-primary shrink-0" aria-hidden="true" />
            <span className="font-title text-title-md text-primary">
              Ghats &amp; Transit Connections
            </span>
          </div>
          <div className="flex flex-wrap gap-3">
            {TRANSIT_HUBS.map((hub) => (
              <div
                key={hub.name}
                className="px-4 py-2 rounded-full bg-surface-container border border-outline font-body text-body-md text-on-surface tabular-nums"
              >
                <strong className="font-semibold text-primary">{hub.name}:</strong> {hub.distance} ({hub.time})
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
