import type { Metadata } from 'next'
import Link from 'next/link'
import type { ReactElement } from 'react'
import { PolicyPageLayout } from '@/components/PolicyPageLayout'
import { hotelData } from '@/data/hotel'
import { buildPageMetadata } from '@/lib/metadata'

const pageTitle = 'Refund Policy'
const pagePath = '/refund-policy'
const pageDescription = `Refund Policy for ${hotelData.name}, Rishikesh — eligible refunds processed within ${hotelData.policies.refundTimeline}.`

export const metadata: Metadata = buildPageMetadata({
  title: `${pageTitle} | ${hotelData.name}`,
  description: pageDescription,
  path: pagePath,
})

const RefundPolicyPage = (): ReactElement => {
  return (
    <PolicyPageLayout
      title={pageTitle}
      path={pagePath}
      description={pageDescription}
    >
      <section className="space-y-3">
        <h2 className="font-serif text-2xl font-bold text-gray-900">
          1. Refund Eligibility
        </h2>
        <p>
          Advance payments for reservations cancelled within the eligible free cancellation
          window ({hotelData.policies.freeCancellationWindow}, as detailed in our{' '}
          <Link
            href="/cancellation-policy"
            className="text-primary-700 font-semibold hover:underline"
          >
            Cancellation Policy
          </Link>
          ) qualify for a full refund of the advance amount paid.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="font-serif text-2xl font-bold text-gray-900">
          2. Processing Timeline
        </h2>
        <p>
          Approved refunds are initiated to the original payment method or bank account
          within <strong>{hotelData.policies.refundTimeline}</strong> from the date the
          cancellation is confirmed by our desk.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="font-serif text-2xl font-bold text-gray-900">
          3. Refund Assistance
        </h2>
        <p>
          If you have not received an approved refund after{' '}
          {hotelData.policies.refundTimeline}, please share your booking confirmation details
          via {hotelData.email} or call {hotelData.phoneDisplay}.
        </p>
      </section>
    </PolicyPageLayout>
  )
}

export default RefundPolicyPage
