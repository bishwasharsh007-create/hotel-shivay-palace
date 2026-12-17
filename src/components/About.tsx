import Image from 'next/image'
import Link from 'next/link'
import type { ReactElement } from 'react'
import { CheckCircle } from 'lucide-react'
import { hotelData } from '@/data/hotel'

const benefits = [
  'Same-bank car access behind Shri Kailash Ashram (51 m) & Janki Setu Parking (220 m)',
  'Short walk to Purnanand Ashram (350 m), GMVN Ganga Resort (500 m) & Gurudwara Sri Hemkunt Sahib (600 m)',
  'Walk across Janki Setu (450 m) to Parmarth Niketan (1.1 km), Gita Bhawan (1.5 km) & Ram Jhula (1.4 km)',
  'Easy pedestrian access to Ved Niketan (800 m), Vanprastha (950 m) & Beatles Ashram / 84 Kutia (1.2 km)',
  '100% Pure Veg Rooftop Cafe open daily 7:00 AM – 11:00 PM & 72-hour free cancellation',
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

        <div className="lg:col-span-7 flex flex-col gap-5 lg:pl-4">
          <span className="font-label text-label-md text-pine uppercase tracking-widest">
            West Bank Convenience · East Bank Access
          </span>
          <h2 className="font-headline text-display-md-mobile md:text-display-md text-primary text-balance">
            Car-Accessible Comfort Near <em className="italic text-accent-hover">Janki Setu &amp; Swarg Ashram</em>
          </h2>
          <p className="font-body text-body-lg text-muted max-w-prose text-pretty">
            Staying on the car-accessible Muni Ki Reti side means your vehicle pulls up right near{' '}
            {hotelData.name} behind Shri Kailash Ashram—steps from Janki Setu Parking, Purnanand
            Ashram, GMVN Ganga Resort, and{' '}
            <Link
              href="/stay-near-hemkund-sahib-gurudwara"
              className="text-primary underline decoration-accent/60 underline-offset-4 hover:text-accent transition-colors"
            >
              Gurudwara Sri Hemkunt Sahib
            </Link>
            —without carrying luggage across pedestrian bridges.
          </p>
          <p className="font-body text-body-md text-muted max-w-prose text-pretty">
            Whenever you want to visit the spiritual Swarg Ashram bank, cross Janki Setu on foot to
            reach Ved Niketan Ashram, Vanprastha Ashram, Parmarth Niketan Ganga Aarti, Beatles
            Ashram (84 Kutia), Ram Jhula, and Gita Bhawan at an unhurried pace.
          </p>

          <ul className="grid grid-cols-1 gap-3 pt-1">
            {benefits.map((benefit) => (
              <li key={benefit} className="flex items-start gap-3">
                <CheckCircle className="w-5 h-5 text-pine flex-shrink-0 mt-1" aria-hidden="true" />
                <span className="font-body text-body-md text-on-surface">{benefit}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
