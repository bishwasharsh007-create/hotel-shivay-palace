import type { ReactElement } from 'react'
import { Navigation } from 'lucide-react'
import { TrackedLink } from '@/components/TrackedLink'
import { hotelData } from '@/data/hotel'

const orderedPlaces = [
  hotelData.nearbyPlaces[2], // Janki Setu (150 m)
  hotelData.nearbyPlaces[3], // Parmarth Niketan (500 m)
  hotelData.nearbyPlaces[1], // Ram Jhula (1.2 km)
  hotelData.nearbyPlaces[5], // Beatles Ashram (1.2 km)
  hotelData.nearbyPlaces[4], // Triveni Ghat (1.8 km)
  hotelData.nearbyPlaces[6], // Rishikesh Railway Station (3.5 km)
  hotelData.nearbyPlaces[0], // Laxman Jhula (3.6 km)
  hotelData.nearbyPlaces[7], // Dehradun Airport (19 km)
]

export const Location = (): ReactElement => {
  return (
    <section
      id="location"
      className="bg-surface py-section-sm md:py-section-lg"
    >
      <div className="max-w-7xl mx-auto px-5 md:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        <div className="lg:col-span-6 flex flex-col gap-6">
          <span className="font-label text-label-md text-pine uppercase tracking-widest">
            Location &amp; Proximity
          </span>
          <h2 className="font-headline text-display-md-mobile md:text-display-md text-primary text-balance">
            Steps from Janki Setu &amp; the Sacred Ganga
          </h2>
          <address className="font-body text-body-lg text-on-surface not-italic text-pretty">
            {hotelData.address.full}
          </address>

          <div>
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
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
            {orderedPlaces.map((place, index) => {
              const isWalkableHighlight = index < 2
              return (
                <div
                  key={place.name}
                  className={`bg-surface-elevated rounded-md px-4 py-3 flex flex-col gap-0.5 ${
                    isWalkableHighlight ? 'border border-pine' : 'border border-outline'
                  }`}
                >
                  <span
                    className={
                      isWalkableHighlight
                        ? 'font-title text-title-md text-primary'
                        : 'font-body text-body-md text-on-surface'
                    }
                  >
                    {place.name}
                  </span>
                  <span
                    className={`font-label text-label-md tabular-nums ${
                      isWalkableHighlight ? 'text-pine' : 'text-muted'
                    }`}
                  >
                    {place.distance} · {place.time}
                  </span>
                </div>
              )
            })}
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
    </section>
  )
}
