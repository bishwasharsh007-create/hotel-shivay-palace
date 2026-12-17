import type { ReactElement } from 'react'
import { Star } from 'lucide-react'
import { hotelData } from '@/data/hotel'

export const Testimonials = (): ReactElement => {
  return (
    <section className="bg-primary text-on-primary py-section-sm md:py-section-lg">
      <div className="max-w-7xl mx-auto px-5 md:px-6 flex flex-col gap-8 md:gap-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 md:gap-6">
          <div className="flex flex-col gap-2">
            <span className="font-label text-label-md text-accent-light uppercase tracking-widest">
              Guest Stories
            </span>
            <h2 className="font-headline text-display-md-mobile md:text-display-md text-on-primary">
              Loved by Families, Couples &amp; Solo Travelers
            </h2>
          </div>

          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-deep-indigo border border-accent-light/40 self-start md:self-auto shrink-0">
            <Star className="w-4 h-4 text-accent-light fill-current" aria-hidden="true" />
            <span className="font-title text-title-md text-on-primary tabular-nums">
              {hotelData.rating.ratingValue} / {hotelData.rating.bestRating} Google Rating ({hotelData.rating.reviewCount} Reviews)
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
          {hotelData.testimonials.map((testimonial) => {
            const isHoneymoon = testimonial.stayType === 'Honeymoon'
            return (
              <article
                key={testimonial.name}
                className="bg-deep-indigo border border-on-primary/15 rounded-lg p-6 flex flex-col justify-between gap-6"
              >
                <p className="font-body text-body-lg text-on-deep-indigo text-pretty">
                  &ldquo;{testimonial.text}&rdquo;
                </p>

                <div className="flex items-center justify-between gap-3 pt-4 border-t border-on-primary/15">
                  <div>
                    <h3 className="font-title text-title-md text-on-primary">
                      {testimonial.name}
                    </h3>
                    <span className="font-body text-body-md text-muted-on-dark">
                      {testimonial.location} · {testimonial.date}
                    </span>
                  </div>
                  <span
                    className={`px-3 py-1 rounded-full font-label text-label-sm shrink-0 ${
                      isHoneymoon
                        ? 'bg-accent-soft text-on-accent'
                        : 'bg-pine text-on-pine'
                    }`}
                  >
                    {testimonial.stayType}
                  </span>
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
