import type { Metadata } from 'next'
import type { ReactElement } from 'react'
import { PolicyPageLayout } from '@/components/PolicyPageLayout'
import { hotelData } from '@/data/hotel'
import { buildPageMetadata } from '@/lib/metadata'

const pageTitle = 'Privacy Policy'
const pagePath = '/privacy-policy'
const pageDescription = `Privacy Policy for ${hotelData.name}, Rishikesh detailing how guest enquiry and contact details are handled.`

export const metadata: Metadata = buildPageMetadata({
  title: `${pageTitle} | ${hotelData.name}`,
  description: pageDescription,
  path: pagePath,
})

const PrivacyPolicyPage = (): ReactElement => {
  return (
    <PolicyPageLayout
      title={pageTitle}
      path={pagePath}
      description={pageDescription}
    >
      <section className="space-y-3">
        <h2 className="font-serif text-2xl font-bold text-gray-900">
          1. Information You Provide
        </h2>
        <p>
          When you submit a room or rooftop cafe enquiry through {hotelData.name}, you
          provide your name, mobile number, optional email address, preferred stay dates,
          guest count, room preference, and any special requests.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="font-serif text-2xl font-bold text-gray-900">
          2. How Your Information Is Used
        </h2>
        <p>
          Our booking enquiry form prepares a pre-filled WhatsApp message directed to{' '}
          {hotelData.phoneDisplay}. We use your details solely to verify room or table
          availability, respond to your stay request, and coordinate check-in at{' '}
          {hotelData.address.full}.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="font-serif text-2xl font-bold text-gray-900">
          3. Third-Party Services &amp; Embedded Maps
        </h2>
        <p>
          When you choose to message us on WhatsApp or interact with the embedded Google
          Maps widget, those services operate under their own respective privacy policies.
          {hotelData.name} does not sell or rent guest contact information to third parties.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="font-serif text-2xl font-bold text-gray-900">
          4. Data Updates &amp; Removal Requests
        </h2>
        <p>
          You may request correction or deletion of your enquiry details at any time by
          emailing {hotelData.email} or calling {hotelData.phoneDisplay}.
        </p>
      </section>
    </PolicyPageLayout>
  )
}

export default PrivacyPolicyPage
