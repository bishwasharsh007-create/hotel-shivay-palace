import type { Metadata } from 'next'
import Link from 'next/link'
import type { ReactElement } from 'react'
import {
  ArrowRight,
  CalendarDays,
  Car,
  Compass,
  Footprints,
  MapPin,
  MessageCircle,
  Sparkles,
  Train,
} from 'lucide-react'
import { FaqSection } from '@/components/FaqSection'
import { Footer } from '@/components/Footer'
import { Header } from '@/components/Header'
import { JsonLd } from '@/components/JsonLd'
import { TrackedLink } from '@/components/TrackedLink'
import { LANDMARKS, TRANSIT_HUBS, TRAVEL_GUIDE_FAQS, hotelData } from '@/data/hotel'
import { buildPageMetadata } from '@/lib/metadata'
import { buildTravelGuidePageSchema } from '@/lib/schema'

const PAGE_PATH = '/rishikesh-travel-guide'
const PAGE_TITLE = 'Rishikesh Guide: Janki Setu Parking, Ganga Aarti & Ashrams'
const PAGE_DESCRIPTION =
  'Local guide to Janki Setu car parking, Parmarth Niketan vs. Purnanand Ghat Ganga Aarti, Beatles Ashram (84 Kutia) walk, Tapovan vs. Muni Ki Reti & 2-day plan.'

export const metadata: Metadata = buildPageMetadata({
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  path: PAGE_PATH,
  ogTitle: `Rishikesh Travel Guide: Janki Setu, Ganga Aarti & Swarg Ashram | ${hotelData.name}`,
  ogDescription:
    'Answer-first Rishikesh visitor guide covering Janki Setu parking, Ganga Aarti timings, walking loop distances, and Muni Ki Reti vs. Tapovan.',
})

const tocItems = [
  { href: '#janki-setu-parking', label: 'Parking & Bridge Rules' },
  { href: '#ganga-aarti-guide', label: 'Ganga Aarti Comparison' },
  { href: '#swarg-ashram-loop', label: 'Swarg Ashram Walking Loop' },
  { href: '#tapovan-vs-muni-ki-reti', label: 'Tapovan vs. Muni Ki Reti' },
  { href: '#itinerary-and-arrival', label: '2-Day Itinerary & Arrival' },
] as const

const landmarkByName = Object.fromEntries(LANDMARKS.map((item) => [item.name, item]))

const walkingLoopStops = [
  {
    stop: '1. Muni Ki Reti Start (Shri Kailash Ashram & Kailash Gate)',
    distance: `${landmarkByName['Shri Kailash Ashram']?.distance ?? '51 m'} · Kailash Gate ${landmarkByName['Kailash Gate']?.distance ?? '290 m'}`,
    note: 'Begin on the car-accessible West Bank behind Shri Kailash Ashram.',
  },
  {
    stop: '2. Cross Janki Setu (Pedestrian Suspension Bridge)',
    distance: `${landmarkByName['Janki Setu']?.distance ?? '450 m'} · ${landmarkByName['Janki Setu']?.time ?? '6 min walk'}`,
    note: 'Walk across the Ganga directly onto the pedestrian Swarg Ashram bank.',
  },
  {
    stop: '3. Ved Niketan Ashram (Ved Niketan Dham)',
    distance: `${landmarkByName['Ved Niketan Ashram']?.distance ?? '800 m'} · ${landmarkByName['Ved Niketan Ashram']?.time ?? '11 min walk'}`,
    note: 'Riverside yoga gardens immediately south-east of Janki Setu.',
  },
  {
    stop: '4. Vanprastha Ashram',
    distance: `${landmarkByName['Vanprastha Ashram']?.distance ?? '950 m'} · ${landmarkByName['Vanprastha Ashram']?.time ?? '13 min walk'}`,
    note: 'Quiet courtyard path along the Swarg Ashram riverside.',
  },
  {
    stop: '5. Beatles Ashram (84 Kutia / Chaurasi Kutia)',
    distance: `${landmarkByName['Beatles Ashram']?.distance ?? '1.2 km'} · ${landmarkByName['Beatles Ashram']?.time ?? '17 min walk'}`,
    note: 'Forest-edge heritage site; check current entry/reopening status before visiting.',
  },
  {
    stop: '6. Parmarth Niketan Ashram',
    distance: `${landmarkByName['Parmarth Niketan Ashram (Ganga Aarti)']?.distance ?? '1.1 km'} · ${landmarkByName['Parmarth Niketan Ashram (Ganga Aarti)']?.time ?? '16 min walk'}`,
    note: 'Iconic riverside ghat known for evening Ganga Aarti.',
  },
  {
    stop: '7. Gita Bhawan & Ram Jhula Walkway',
    distance: `Ram Jhula ${landmarkByName['Ram Jhula']?.distance ?? '1.4 km'} · Gita Bhawan ${landmarkByName['Gita Bhawan']?.distance ?? '1.5 km'}`,
    note: 'Complete the Swarg Ashram market loop before walking back across Janki Setu.',
  },
] as const

const tapovanComparisonRows = [
  {
    criterion: 'Car Access & Highway Traffic',
    muniKiReti: 'Flatter Muni Ki Reti lanes off NH-7 near Janki Setu Parking (220 m), avoiding narrow hillside jams.',
    tapovan: 'Steep internal lanes off busy Badrinath Highway (NH-7), prone to weekend bottlenecks.',
  },
  {
    criterion: 'Walking Distance to Parmarth Niketan & Ashrams',
    muniKiReti: '6-min walk to Janki Setu, then flat 11–20 min walk to Ved Niketan, Parmarth Niketan & Gita Bhawan.',
    tapovan: 'Requires crossing Laxman Jhula / Bajrang Setu area or driving south through town traffic.',
  },
  {
    criterion: 'Ganga Aarti Access',
    muniKiReti: 'Walk 4 min (350 m) to Purnanand Ghat or 16 min (1.1 km) across Janki Setu to Parmarth Niketan.',
    tapovan: 'Typically needs an auto-rickshaw or 25–40 min commute to Parmarth Niketan or Triveni Ghat.',
  },
  {
    criterion: 'Evening Atmosphere',
    muniKiReti: 'Calm ashram neighborhood with peaceful riverside walks and sunrise/sunset hill views.',
    tapovan: 'Lively backpacker café strip, busy late-night streets, and hostel/retreat crowds.',
  },
  {
    criterion: 'Hemkund Sahib / Char Dham Route Convenience',
    muniKiReti: '600 m (8-min walk / 3-min drive via NH-7) to Gurudwara Sri Hemkunt Sahib for smooth morning exits.',
    tapovan: 'Convenient for north-bound highway starts, though morning parking and luggage loading can be tighter.',
  },
  {
    criterion: 'Best For',
    muniKiReti: 'Families, driving guests, Ganga Aarti visitors, couples, and Hemkund Sahib / ashram stopovers.',
    tapovan: 'Solo backpackers, rafting groups, and long-term teacher-training students.',
  },
] as const

const itineraryRows = [
  {
    window: 'Day 1 · Afternoon',
    plan: `Check in from ${hotelData.policies.checkInTime} at Hotel Shivay Palace in Muni Ki Reti, rest in AC rooms, or attend darshan at Gurudwara Sri Hemkunt Sahib (600 m) and Shri Kailash Ashram (51 m).`,
  },
  {
    window: 'Day 1 · Evening',
    plan: 'Walk 4 minutes (350 m) to Purnanand Ghat or cross Janki Setu (450 m) 30–45 minutes before sunset for Parmarth Niketan Ganga Aarti, then return for Pure Veg dinner before 11:00 PM last order.',
  },
  {
    window: 'Day 2 · Morning',
    plan: 'Start with 7:00 AM breakfast parathas and ginger masala chai at our 100% Pure Veg Rooftop Cafe, then walk the Janki Setu → Ved Niketan → Vanprastha → Beatles Ashram → Gita Bhawan → Ram Jhula loop.',
  },
  {
    window: 'Day 2 · Checkout / Onward',
    plan: `Check out by ${hotelData.policies.checkOutTime} (use 24-hour reception luggage storage if exploring further), or visit Triveni Ghat (1.8 km) before heading to Rishikesh Railway Station (3.5 km) or Dehradun Airport (19 km).`,
  },
] as const

const guideCrossLinks = [
  {
    title: 'Stay Near Janki Setu',
    description: '13-landmark distance matrix & car-accessible Muni Ki Reti rooms.',
    href: '/stay-near-janki-setu',
  },
  {
    title: 'Near Hemkund Sahib Gurudwara',
    description: 'Yatra & family NH-7 stopover just 600 m from Gurudwara Sri Hemkunt Sahib.',
    href: '/stay-near-hemkund-sahib-gurudwara',
  },
  {
    title: 'Rooms & Tariffs',
    description: 'Compare 4 AC room categories starting ₹2,399/night.',
    href: '/rooms',
  },
  {
    title: '100% Pure Veg Rooftop Cafe',
    description: 'Daily 7:00 AM–11:00 PM menu with mountain & Ganga views.',
    href: '/rooftop-cafe',
  },
] as const

const AnswerCapsule = ({ children }: { children: string }): ReactElement => (
  <div className="bg-pine-soft/50 border-l-4 border-pine rounded-r-xl p-5 my-4">
    <p className="font-label text-label-md text-pine uppercase tracking-widest mb-1.5">
      Quick Answer
    </p>
    <p className="font-body text-body-lg text-primary leading-relaxed">{children}</p>
  </div>
)

const RishikeshTravelGuidePage = (): ReactElement => {
  const schema = buildTravelGuidePageSchema({
    title: PAGE_TITLE,
    path: PAGE_PATH,
    description: PAGE_DESCRIPTION,
    faqs: TRAVEL_GUIDE_FAQS,
  })

  return (
    <div className="min-h-screen bg-surface flex flex-col">
      <JsonLd data={schema} />
      <Header />

      <main className="flex-1">
        <section className="bg-deep-indigo text-white pt-24 pb-14 md:pt-28 md:pb-16 px-5 md:px-6 border-b border-outline">
          <div className="max-w-7xl mx-auto">
            <nav aria-label="Breadcrumb" className="text-sm text-white/75 mb-4">
              <Link href="/" className="hover:text-accent-light transition-colors">
                Home
              </Link>
              <span className="mx-2">/</span>
              <span className="text-white">Rishikesh Travel Guide</span>
            </nav>

            <p className="font-label text-label-md text-accent-light uppercase tracking-widest mb-3">
              Local Visitor Utility Guide · Updated December 2026
            </p>
            <h1 className="font-headline text-display-md-mobile md:text-display-lg text-white max-w-4xl leading-tight mb-5">
              Rishikesh Travel Guide: Janki Setu Parking, Ganga Aarti &amp; Swarg Ashram
            </h1>
            <p className="font-body text-body-lg text-white/90 max-w-3xl leading-relaxed mb-8">
              An exact, ground-verified walking and logistics guide written from Muni Ki Reti—so
              driving families, solo travelers, and yatris know where to park, how to cross Janki
              Setu on foot, and when to reach evening Ganga Aarti without guesswork.
            </p>

            <div className="flex flex-wrap gap-2.5">
              {tocItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="px-4 py-2 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 font-label text-label-md text-white transition-colors"
                >
                  {item.label}
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* Section 1: Janki Setu Parking & Car Rules */}
        <section
          id="janki-setu-parking"
          className="py-section-sm md:py-14 px-5 md:px-6 bg-surface border-b border-outline scroll-mt-20"
        >
          <div className="max-w-5xl mx-auto">
            <div className="flex items-center gap-2 text-pine font-label text-label-md uppercase tracking-widest mb-2">
              <Car className="w-4 h-4" aria-hidden="true" />
              <span>Parking &amp; Bridge Access</span>
            </div>
            <h2 className="font-headline text-display-md-mobile md:text-display-md text-primary text-balance">
              Where Should You Park Near Parmarth Niketan, Gita Bhawan &amp; Janki Setu? (Can Cars Cross Janki Setu?)
            </h2>

            <AnswerCapsule>
              Four-wheelers cannot cross Janki Setu into the pedestrian Swarg Ashram ashram lanes.
              Driving visitors should park on the car-accessible Muni Ki Reti (West Bank) side—such
              as at public Janki Setu Parking (220 m, 3-minute walk from Hotel Shivay Palace, where
              municipal parking charges apply)—and walk across the suspension bridge cleanly.
            </AnswerCapsule>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
              <div className="bg-surface-elevated border border-outline rounded-xl p-5">
                <h3 className="font-title text-title-md text-primary mb-1.5">
                  Same-Bank Arrival (Muni Ki Reti)
                </h3>
                <p className="font-body text-body-md text-muted">
                  Hotel Shivay Palace sits behind Shri Kailash Ashram (51 m) and Kailash Gate (290
                  m), allowing guests to unload luggage without crossing a river bridge.
                </p>
              </div>
              <div className="bg-surface-elevated border border-outline rounded-xl p-5">
                <h3 className="font-title text-title-md text-primary mb-1.5">
                  Janki Setu Parking (220 m)
                </h3>
                <p className="font-body text-body-md text-muted">
                  Day visitors driving directly to Parmarth Niketan or Gita Bhawan use public Janki
                  Setu Parking on the Muni Ki Reti side (municipal parking charges apply).
                </p>
              </div>
              <div className="bg-surface-elevated border border-outline rounded-xl p-5">
                <h3 className="font-title text-title-md text-primary mb-1.5">
                  Pedestrian Walk Across Bridge
                </h3>
                <p className="font-body text-body-md text-muted">
                  Janki Setu (450 m, 6-minute walk) carries pedestrians and two-wheelers across the
                  Ganga directly to Swarg Ashram temples, ghats, and markets.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Section 2: Ganga Aarti Guide */}
        <section
          id="ganga-aarti-guide"
          className="py-section-sm md:py-14 px-5 md:px-6 bg-surface-container border-b border-outline scroll-mt-20"
        >
          <div className="max-w-5xl mx-auto">
            <div className="flex items-center gap-2 text-pine font-label text-label-md uppercase tracking-widest mb-2">
              <Sparkles className="w-4 h-4" aria-hidden="true" />
              <span>Evening Ceremony Timing</span>
            </div>
            <h2 className="font-headline text-display-md-mobile md:text-display-md text-primary text-balance">
              How to Attend Parmarth Niketan &amp; Purnanand Ghat Ganga Aarti from Janki Setu?
            </h2>

            <AnswerCapsule>
              Evening Ganga Aarti takes place daily around sunset, typically between 5:30 PM and
              6:30 PM depending on the season, so arrive 30 to 45 minutes early for riverside steps.
              Purnanand Ghat (350 m, 4-minute walk) sits on the same Muni Ki Reti bank, while
              Parmarth Niketan (1.1 km, 16-minute walk) lies across Janki Setu.
            </AnswerCapsule>

            <div className="overflow-x-auto rounded-2xl border border-outline bg-surface-elevated mt-6">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-deep-indigo text-white font-label text-label-md uppercase tracking-wider">
                    <th className="p-4">Feature</th>
                    <th className="p-4">Purnanand Ghat Ganga Aarti</th>
                    <th className="p-4">Parmarth Niketan Ganga Aarti</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-outline font-body text-body-md text-on-surface-elevated">
                  <tr>
                    <td className="p-4 font-title text-title-md text-primary">Distance from Hotel</td>
                    <td className="p-4">{landmarkByName['Purnanand Ghat & Ashram']?.distance} · {landmarkByName['Purnanand Ghat & Ashram']?.time}</td>
                    <td className="p-4">{landmarkByName['Parmarth Niketan Ashram (Ganga Aarti)']?.distance} · {landmarkByName['Parmarth Niketan Ashram (Ganga Aarti)']?.time}</td>
                  </tr>
                  <tr>
                    <td className="p-4 font-title text-title-md text-primary">River Bank &amp; Route</td>
                    <td className="p-4">Same West Bank (Muni Ki Reti — no bridge crossing)</td>
                    <td className="p-4">East Bank (Swarg Ashram — walk straight across Janki Setu)</td>
                  </tr>
                  <tr>
                    <td className="p-4 font-title text-title-md text-primary">Setting &amp; Crowd</td>
                    <td className="p-4">Quieter riverside ghat suited to calm family evenings</td>
                    <td className="p-4">Grand ashram ceremony with devotional music and large crowds</td>
                  </tr>
                  <tr>
                    <td className="p-4 font-title text-title-md text-primary">Best Arrival Window</td>
                    <td className="p-4">30 minutes prior to daily sunset (5:30 PM–6:30 PM seasonal)</td>
                    <td className="p-4">35–45 minutes prior to sunset for front riverside steps</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* Section 3: Swarg Ashram Walking Loop */}
        <section
          id="swarg-ashram-loop"
          className="py-section-sm md:py-14 px-5 md:px-6 bg-surface border-b border-outline scroll-mt-20"
        >
          <div className="max-w-5xl mx-auto">
            <div className="flex items-center gap-2 text-pine font-label text-label-md uppercase tracking-widest mb-2">
              <Footprints className="w-4 h-4" aria-hidden="true" />
              <span>Half-Day Pedestrian Circuit</span>
            </div>
            <h2 className="font-headline text-display-md-mobile md:text-display-md text-primary text-balance">
              How to Cover Swarg Ashram, Gita Bhawan, Vanprastha, Ved Niketan &amp; Beatles Ashram (84 Kutia) in One Walking Loop?
            </h2>

            <AnswerCapsule>
              Begin in Muni Ki Reti behind Shri Kailash Ashram (51 m) and Kailash Gate (290 m),
              walk across Janki Setu (450 m) to Ved Niketan Ashram (800 m) and Vanprastha Ashram
              (950 m), continue to Beatles Ashram / 84 Kutia (1.2 km; check current entry status),
              and loop past Parmarth Niketan (1.1 km), Gita Bhawan (1.5 km), and Ram Jhula (1.4 km).
            </AnswerCapsule>

            <div className="overflow-x-auto rounded-2xl border border-outline bg-surface-elevated mt-6">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-deep-indigo text-white font-label text-label-md uppercase tracking-wider">
                    <th className="p-4">Ordered Stop</th>
                    <th className="p-4">Verified Distance From Hotel</th>
                    <th className="p-4">Route Note</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-outline font-body text-body-md text-on-surface-elevated">
                  {walkingLoopStops.map((row) => (
                    <tr key={row.stop} className="hover:bg-surface transition-colors">
                      <td className="p-4 font-title text-title-md text-primary">{row.stop}</td>
                      <td className="p-4 font-label text-pine whitespace-nowrap">{row.distance}</td>
                      <td className="p-4 text-muted">{row.note}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="mt-5 bg-surface-container border border-outline rounded-xl p-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
              <p className="font-body text-body-md text-muted">
                <strong className="text-primary">Same-Bank West Bank Highlights:</strong> GMVN Ganga
                Resort ({landmarkByName['GMVN Ganga Resort']?.distance} ·{' '}
                {landmarkByName['GMVN Ganga Resort']?.time}) and Gurudwara Sri Hemkunt Sahib (
                {landmarkByName['Gurudwara Sri Hemkunt Sahib']?.distance} ·{' '}
                {landmarkByName['Gurudwara Sri Hemkunt Sahib']?.time}).
              </p>
              <Link
                href="/stay-near-hemkund-sahib-gurudwara"
                className="font-label text-label-lg text-pine hover:text-primary transition-colors inline-flex items-center gap-1.5 shrink-0"
              >
                <span>Hemkund Sahib Stopover Guide</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>

        {/* Section 4: Tapovan vs Muni Ki Reti */}
        <section
          id="tapovan-vs-muni-ki-reti"
          className="py-section-sm md:py-14 px-5 md:px-6 bg-surface-container border-b border-outline scroll-mt-20"
        >
          <div className="max-w-5xl mx-auto">
            <div className="flex items-center gap-2 text-pine font-label text-label-md uppercase tracking-widest mb-2">
              <Compass className="w-4 h-4" aria-hidden="true" />
              <span>Neighborhood Comparison</span>
            </div>
            <h2 className="font-headline text-display-md-mobile md:text-display-md text-primary text-balance">
              Tapovan vs. Muni Ki Reti (Janki Setu): Where Should You Stay in Rishikesh?
            </h2>

            <AnswerCapsule>
              Stay in Muni Ki Reti near Janki Setu for flatter car access without steep highway
              bottlenecks plus direct walking proximity to Parmarth Niketan, Gita Bhawan, Ram Jhula,
              and Gurudwara Sri Hemkunt Sahib. Stay in Tapovan if your trip focuses on Laxman Jhula
              backpacker cafes, yoga teacher-training studios, or rafting pickups uphill on NH-7.
            </AnswerCapsule>

            <div className="overflow-x-auto rounded-2xl border border-outline bg-surface-elevated mt-6">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-deep-indigo text-white font-label text-label-md uppercase tracking-wider">
                    <th className="p-4">Decision Factor</th>
                    <th className="p-4">Muni Ki Reti (Near Janki Setu)</th>
                    <th className="p-4">Tapovan</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-outline font-body text-body-md text-on-surface-elevated">
                  {tapovanComparisonRows.map((row) => (
                    <tr key={row.criterion} className="hover:bg-surface transition-colors">
                      <td className="p-4 font-title text-title-md text-primary">{row.criterion}</td>
                      <td className="p-4">{row.muniKiReti}</td>
                      <td className="p-4 text-muted">{row.tapovan}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* Section 5: 2-Day Itinerary & Arrival */}
        <section
          id="itinerary-and-arrival"
          className="py-section-sm md:py-14 px-5 md:px-6 bg-surface border-b border-outline scroll-mt-20"
        >
          <div className="max-w-5xl mx-auto">
            <div className="flex items-center gap-2 text-pine font-label text-label-md uppercase tracking-widest mb-2">
              <CalendarDays className="w-4 h-4" aria-hidden="true" />
              <span>2-Day Plan &amp; Transit</span>
            </div>
            <h2 className="font-headline text-display-md-mobile md:text-display-md text-primary text-balance">
              2-Day Rishikesh Itinerary &amp; How to Reach Muni Ki Reti
            </h2>

            <AnswerCapsule>
              Reach Muni Ki Reti via Dehradun Airport (19 km, 40-minute drive), Rishikesh Railway
              Station (3.5 km, 16-minute drive), or NH-7 from Haridwar and Delhi. Spend Day 1
              around Janki Setu and evening Ganga Aarti followed by Pure Veg rooftop dining, and Day
              2 walking the morning Swarg Ashram and Beatles Ashram loop.
            </AnswerCapsule>

            <div className="overflow-x-auto rounded-2xl border border-outline bg-surface-elevated mt-6">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-deep-indigo text-white font-label text-label-md uppercase tracking-wider">
                    <th className="p-4">Schedule Window</th>
                    <th className="p-4">Walkable Plan From Hotel Shivay Palace</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-outline font-body text-body-md text-on-surface-elevated">
                  {itineraryRows.map((row) => (
                    <tr key={row.window} className="hover:bg-surface transition-colors">
                      <td className="p-4 font-title text-title-md text-primary whitespace-nowrap">
                        {row.window}
                      </td>
                      <td className="p-4">{row.plan}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
              {TRANSIT_HUBS.map((hub) => (
                <div
                  key={hub.name}
                  className="bg-surface-container rounded-xl p-4 border border-outline flex items-center justify-between gap-3"
                >
                  <div className="flex items-center gap-2.5">
                    <Train className="w-5 h-5 text-pine shrink-0" aria-hidden="true" />
                    <span className="font-title text-title-md text-primary">{hub.name}</span>
                  </div>
                  <span className="font-label text-label-md text-muted shrink-0">
                    {hub.distance} · {hub.time}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>

        <FaqSection
          kicker="Rishikesh Guide FAQs"
          title="Frequently Asked Rishikesh Planning Questions"
          faqs={TRAVEL_GUIDE_FAQS}
          backgroundClassName="bg-surface-container border-b border-outline"
        />

        <section className="py-12 px-5 md:px-6 bg-surface">
          <div className="max-w-7xl mx-auto flex flex-col gap-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <h2 className="font-headline text-headline-md text-primary">
                  Ready to Base Your Trip in Muni Ki Reti?
                </h2>
                <p className="font-body text-body-md text-muted mt-1">
                  Explore room options near Janki Setu, Gurudwara Sri Hemkunt Sahib, or connect
                  directly with our 24-hour desk.
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <TrackedLink
                  href={hotelData.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  eventName="whatsapp_click"
                  eventParams={{ placement: 'travel_guide_cta' }}
                  className="btn-primary inline-flex items-center gap-2"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  <span>Ask Front Desk on WhatsApp</span>
                </TrackedLink>
                <Link
                  href="/packages"
                  className="btn-outline inline-flex items-center gap-2"
                >
                  <span>Couple Packages (From ₹8,499)</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
                <TrackedLink
                  href={hotelData.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  eventName="directions_click"
                  eventParams={{ source_page: PAGE_PATH }}
                  className="btn-outline inline-flex items-center gap-2"
                >
                  <MapPin className="w-4 h-4" aria-hidden="true" />
                  <span>Google Maps Route</span>
                </TrackedLink>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {guideCrossLinks.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="bg-surface-elevated border border-outline rounded-xl p-5 hover:border-accent transition-colors flex flex-col justify-between gap-3"
                >
                  <div>
                    <h3 className="font-title text-title-md text-primary mb-1">{item.title}</h3>
                    <p className="font-body text-body-md text-muted">{item.description}</p>
                  </div>
                  <span className="font-label text-label-md text-pine inline-flex items-center gap-1">
                    <span>Explore</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}

export default RishikeshTravelGuidePage
