import type { Metadata } from 'next'
import Link from 'next/link'
import type { ReactElement } from 'react'
import { PolicyPageLayout } from '@/components/PolicyPageLayout'
import { hotelData } from '@/data/hotel'
import { buildPageMetadata } from '@/lib/metadata'

const pageTitle = 'Cancellation Policy'
const pagePath = '/cancellation-policy'
const pageDescription = `Reservation Cancellation Policy for ${hotelData.name}, Rishikesh — free cancellation up to ${hotelData.policies.freeCancellationWindow}.`

export const metadata: Metadata = buildPageMetadata({
  title: `${pageTitle} | ${hotelData.name}`,
  description: pageDescription,
  path: pagePath,
})

const CancellationPolicyPage = (): ReactElement => {
  return (
    <PolicyPageLayout
      title={pageTitle}
      path={pagePath}
      description={pageDescription}
    >
      <section className="space-y-3">
        <h2 className="font-serif text-2xl font-bold text-gray-900">
          1. Free Cancellation Window
        </h2>
        <p>
          Reservations may be cancelled free of charge up to{' '}
          <strong>{hotelData.policies.freeCancellationWindow}</strong> (standard check-in{' '}
          {hotelData.policies.checkInTime}).
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="font-serif text-2xl font-bold text-gray-900">
          2. Late Cancellations &amp; No-Shows
        </h2>
        <p>
          Cancellations requested within {hotelData.policies.freeCancellationHours} hours of
          the scheduled check-in time, or failure to arrive without prior notice (no-show),
          may incur retention charges up to the first night&apos;s room tariff, depending on
          season and booking terms confirmed at the time of reservation.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="font-serif text-2xl font-bold text-gray-900">
          3. How to Cancel or Modify a Stay
        </h2>
        <p>
          Please contact our reception desk directly on {hotelData.phoneDisplay} (call or
          WhatsApp) or email {hotelData.email} with your booking name and check-in date. For
          eligible refund timelines, please review our{' '}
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

export default CancellationPolicyPage
