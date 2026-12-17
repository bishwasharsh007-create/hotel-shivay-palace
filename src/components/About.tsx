import Image from 'next/image'
import type { ReactElement } from 'react'
import { CheckCircle } from 'lucide-react'
import { hotelData } from '@/data/hotel'

const benefits = [
  '150 m (2-minute walk) to Janki Setu pedestrian suspension bridge',
  '6-minute walk to Parmarth Niketan & evening Ganga Aarti',
  'Signature rooftop cafe open daily 7:00 AM – 11:00 PM',
  '24-hour reception, 24/7 security, and on-site parking facility',
  'Free cancellation up to 72 hours prior to check-in',
]

export const About = (): ReactElement => {
  return (
    <section id="about" className="bg-surface py-section-sm md:py-section-lg border-b border-outline">
      <div className="max-w-7xl mx-auto px-5 md:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        <div className="lg:col-span-5 relative pb-8 sm:pb-0">
          <div className="relative h-[380px] sm:h-[440px] lg:h-[480px] rounded-t-full rounded-b-lg overflow-hidden border border-outline bg-surface-container">
            <Image
              src={hotelData.aboutImage}
              alt="Hotel Shivay Palace lobby with Lord Shiva Himalayan mural and reception desk"
              fill
              sizes="(max-width: 1024px) 100vw, 42vw"
              className="object-cover object-[44%_center]"
            />
          </div>

          <div className="absolute bottom-0 sm:-bottom-5 right-4 bg-surface-elevated border border-outline rounded-lg px-5 py-4 shadow-md flex items-center gap-6">
            <div>
              <span className="block font-label text-label-sm text-muted uppercase tracking-wider">
                Check-in
              </span>
              <span className="font-title text-title-lg text-primary tabular-nums">
                {hotelData.policies.checkInTime}
              </span>
            </div>
            <div className="w-px h-8 bg-outline" aria-hidden="true" />
            <div>
              <span className="block font-label text-label-sm text-muted uppercase tracking-wider">
                Check-out
              </span>
              <span className="font-title text-title-lg text-primary tabular-nums">
                {hotelData.policies.checkOutTime}
              </span>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7 flex flex-col gap-6 lg:pl-4">
          <span className="font-label text-label-md text-pine uppercase tracking-widest">
            The Sanctuary
          </span>
          <h2 className="font-headline text-display-md-mobile md:text-display-md text-primary text-balance">
            Your Home Away From Home in the <em className="italic text-accent-hover">Yoga Capital</em>
          </h2>
          <p className="font-body text-body-lg text-muted max-w-prose text-pretty">
            Tucked behind Shri Kailash Aashram in peaceful Muni Ki Reti, {hotelData.name} pairs
            spotless 3-star hospitality with travertine warmth, attentive family-like staff, and
            effortless access to the sacred Ganga riverfront.
          </p>

          <ul className="grid grid-cols-1 gap-3 pt-2">
            {benefits.map((benefit) => (
              <li key={benefit} className="flex items-start gap-3">
                <CheckCircle className="w-5 h-5 text-pine flex-shrink-0 mt-1" aria-hidden="true" />
                <span className="font-body text-body-lg text-on-surface">{benefit}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
