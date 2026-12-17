import type { Metadata } from 'next'
import Link from 'next/link'
import type { ReactElement } from 'react'
import { PolicyPageLayout } from '@/components/PolicyPageLayout'
import { hotelData } from '@/data/hotel'
import { buildPageMetadata } from '@/lib/metadata'

const pageTitle = 'Terms & Conditions'
const pagePath = '/terms-and-conditions'
const pageDescription = `Guest stay Terms & Conditions for ${hotelData.name}, Rishikesh including check-in (${hotelData.policies.checkInTime}), check-out (${hotelData.policies.checkOutTime}), and house rules.`

export const metadata: Metadata = buildPageMetadata({
  title: `${pageTitle} | ${hotelData.name}`,
  description: pageDescription,
  path: pagePath,
})

const TermsAndConditionsPage = (): ReactElement => {
  return (
    <PolicyPageLayout
      title={pageTitle}
      path={pagePath}
      description={pageDescription}
    >
      <section className="space-y-3">
        <h2 className="font-serif text-2xl font-bold text-gray-900">
          1. Check-In &amp; Check-Out Policy
        </h2>
        <ul className="list-disc pl-6 space-y-2">
          <li>
            Standard check-in time is <strong>{hotelData.policies.checkInTime}</strong>.
          </li>
          <li>
            Standard check-out time is <strong>{hotelData.policies.checkOutTime}</strong>.
          </li>
          <li>
            Early check-in or late check-out is subject to room availability; complimentary
            luggage storage is available at our 24-hour reception.
          </li>
        </ul>
      </section>

      <section className="space-y-3">
        <h2 className="font-serif text-2xl font-bold text-gray-900">
          2. Identification &amp; Registration
        </h2>
        <p>
          All adult guests are required to present a valid original government-issued photo
          ID (Aadhaar Card, Passport, Driving Licence, or Voter ID; valid Passport and Visa
          for international travelers) at the time of check-in in accordance with local
          regulations in Uttarakhand.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="font-serif text-2xl font-bold text-gray-900">
          3. Tariffs &amp; Booking Confirmation
        </h2>
        <p>
          Room tariffs displayed on this website are indicative and subject to seasonal
          demand and availability. Bookings submitted via WhatsApp or phone are confirmed
          only once confirmed directly by {hotelData.name} reception.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="font-serif text-2xl font-bold text-gray-900">
          4. Guest Conduct &amp; Related Policies
        </h2>
        <p>
          Guests are requested to maintain peaceful conduct out of respect for fellow
          travelers and nearby spiritual landmarks in Muni Ki Reti. Cancellations and
          refunds are governed by our{' '}
          <Link
            href="/cancellation-policy"
            className="text-primary-700 font-semibold hover:underline"
          >
            Cancellation Policy
          </Link>{' '}
          and{' '}
          <Link
            href="/refund-policy"
            className="text-primary-700 font-semibold hover:underline"
          >
            Refund Policy
          </Link>
          .
        </p>
      </section>
    </PolicyPageLayout>
  )
}

export default TermsAndConditionsPage
