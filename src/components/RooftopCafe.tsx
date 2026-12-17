import Link from 'next/link'
import type { ReactElement } from 'react'
import { Sunrise, Utensils, Coffee, Moon, UtensilsCrossed, ArrowRight } from 'lucide-react'
import { hotelData } from '@/data/hotel'
import { RooftopCafeShowcase } from '@/components/RooftopCafeShowcase'
import { TrackedLink } from '@/components/TrackedLink'

const experiences = [
  {
    icon: Sunrise,
    title: 'Morning Chai & Breakfast',
    description:
      'Freshly brewed masala chai, stuffed parathas, and pure-veg breakfast from 7:00 AM.',
  },
  {
    icon: Utensils,
    title: '100% Pure Veg Kitchen',
    description:
      'Authentic North Indian, Himalayan, and Satvik vegetarian dishes prepared fresh to order.',
  },
  {
    icon: Coffee,
    title: 'All-Day Cafe Favorites',
    description: 'Over 50 pure veg items—coffees, snacks, pasta, and platters served all day.',
  },
  {
    icon: Moon,
    title: 'Post-Ganga Aarti Dining',
    description:
      'Unwind after evening Ganga Aarti at Parmarth Niketan with views of illuminated Janki Setu.',
  },
]

export const RooftopCafe = (): ReactElement => {
  const stats = [
    { value: hotelData.cafe.opensDisplay, label: 'Opens Daily' },
    { value: hotelData.cafe.lastOrderDisplay, label: 'Last Order' },
    { value: `${hotelData.cafe.menuItemsCount} Veg`, label: 'Pure Veg Items' },
    { value: `${hotelData.rating.ratingValue} ★`, label: 'Google Rating' },
  ]

  return (
    <section
      id="cafe"
      className="bg-gradient-to-br from-pine to-deep-indigo text-on-pine py-section-sm md:py-section-lg"
    >
      <div className="max-w-7xl mx-auto px-5 md:px-6 flex flex-col gap-10 md:gap-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          <div className="lg:col-span-5 flex flex-col gap-6">
            <span className="font-label text-label-md text-accent-light uppercase tracking-widest">
              100% Pure Vegetarian Rooftop Cafe
            </span>
            <h2 className="font-headline text-display-md-mobile md:text-display-md text-on-pine text-balance">
              <em className="italic text-accent-light">Pure Veg Dining</em> Above Janki Setu &amp; the Ganga
            </h2>
            <p className="font-body text-body-lg text-muted-on-dark text-pretty">
              Perched atop Hotel Shivay Palace near Janki Setu and Ram Jhula, our 100% Pure
              Vegetarian rooftop cafe welcomes hotel guests and walk-in diners for sunrise chai,
              sunset snacks, and post-Ganga Aarti dinners.
            </p>

            <div className="grid grid-cols-2 gap-4 py-2">
              {stats.map((stat) => (
                <div
                  key={stat.label}
                  className="border border-on-pine/20 rounded-md p-3.5 bg-deep-indigo/40"
                >
                  <span className="block font-title text-title-lg text-accent-light tabular-nums">
                    {stat.value}
                  </span>
                  <span className="font-body text-body-md text-muted-on-dark">{stat.label}</span>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <TrackedLink
                href={hotelData.whatsappCafeHref}
                target="_blank"
                rel="noopener noreferrer"
                eventName="whatsapp_click"
                eventParams={{ placement: 'rooftop_cta' }}
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-accent text-on-accent hover:bg-accent-hover transition-colors duration-state-change font-label text-label-lg"
              >
                <UtensilsCrossed className="w-5 h-5" aria-hidden="true" />
                <span>Reserve a Table on WhatsApp</span>
              </TrackedLink>

              <Link
                href="/rooftop-cafe"
                className="inline-flex items-center gap-1.5 font-label text-label-lg text-accent-light hover:text-on-pine transition-colors duration-state-change"
              >
                <span>View Pure Veg Menu</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-7">
            <RooftopCafeShowcase
              dayImage={hotelData.cafe.dayImage}
              nightImage={hotelData.cafe.backgroundImage}
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 md:gap-6">
          {experiences.map((item) => (
            <div
              key={item.title}
              className="border border-on-pine/25 rounded-lg p-5 bg-deep-indigo/35 flex flex-col gap-2"
            >
              <item.icon className="w-6 h-6 text-accent-light mb-1" aria-hidden="true" />
              <h3 className="font-title text-title-md text-on-pine">{item.title}</h3>
              <p className="font-body text-body-md text-muted-on-dark">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
