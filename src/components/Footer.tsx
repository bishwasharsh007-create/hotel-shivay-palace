import Image from 'next/image'
import Link from 'next/link'
import type { ReactElement } from 'react'
import { Facebook, Instagram, ExternalLink } from 'lucide-react'
import { TripadvisorIcon } from '@/components/SocialIcons'
import { TrackedLink } from '@/components/TrackedLink'
import { hotelData } from '@/data/hotel'

export const Footer = (): ReactElement => {
  return (
    <footer className="bg-deep-indigo text-on-deep-indigo border-t border-on-deep-indigo/15">
      <div className="max-w-7xl mx-auto px-5 md:px-6 py-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
        <div className="lg:col-span-3 flex flex-col gap-4">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-full bg-surface-elevated overflow-hidden flex items-center justify-center shrink-0">
              <Image
                src={hotelData.logoPath}
                alt={`${hotelData.name} official emblem`}
                width={44}
                height={44}
                className="w-10 h-10 object-contain"
              />
            </div>
            <span className="font-headline text-title-lg text-on-deep-indigo">
              {hotelData.name}
            </span>
          </div>
          <p className="font-body text-body-md text-muted-on-dark text-pretty">
            Three-Star Boutique Hotel &amp; 100% Pure Veg Rooftop Cafe in Muni Ki Reti, Rishikesh.
            450 m from Janki Setu (3-min walk to Janki Setu Parking).
          </p>
          <div className="flex items-center gap-3 pt-1">
            <a
              href={hotelData.social.facebook}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
              className="w-9 h-9 rounded-full border border-on-deep-indigo/25 flex items-center justify-center text-muted-on-dark hover:text-accent-light hover:border-accent-light transition-colors duration-state-change"
            >
              <Facebook className="w-4 h-4" aria-hidden="true" />
            </a>
            <a
              href={hotelData.social.instagram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="w-9 h-9 rounded-full border border-on-deep-indigo/25 flex items-center justify-center text-muted-on-dark hover:text-accent-light hover:border-accent-light transition-colors duration-state-change"
            >
              <Instagram className="w-4 h-4" aria-hidden="true" />
            </a>
            <a
              href={hotelData.social.tripadvisor}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Tripadvisor"
              className="w-9 h-9 rounded-full border border-on-deep-indigo/25 flex items-center justify-center text-muted-on-dark hover:text-accent-light hover:border-accent-light transition-colors duration-state-change"
            >
              <TripadvisorIcon className="w-4 h-4" />
            </a>
          </div>
        </div>

        <div className="lg:col-span-2 flex flex-col gap-3">
          <h4 className="font-label text-label-md text-accent-light uppercase tracking-wider">
            Explore
          </h4>
          {hotelData.quickLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="font-body text-body-md text-muted-on-dark hover:text-on-deep-indigo transition-colors duration-state-change"
            >
              {link.label}
            </Link>
          ))}
        </div>

        <div className="lg:col-span-2 flex flex-col gap-3">
          <h4 className="font-label text-label-md text-accent-light uppercase tracking-wider">
            Local Guides
          </h4>
          <Link
            href="/stay-near-janki-setu"
            className="font-body text-body-md text-muted-on-dark hover:text-on-deep-indigo transition-colors duration-state-change"
          >
            Stay Near Janki Setu
          </Link>
          <Link
            href="/stay-near-hemkund-sahib-gurudwara"
            className="font-body text-body-md text-muted-on-dark hover:text-on-deep-indigo transition-colors duration-state-change"
          >
            Near Hemkund Sahib Gurudwara
          </Link>
          <Link
            href="/rishikesh-travel-guide"
            className="font-body text-body-md text-muted-on-dark hover:text-on-deep-indigo transition-colors duration-state-change"
          >
            Rishikesh Travel Guide
          </Link>
        </div>

        <div className="lg:col-span-2 flex flex-col gap-3">
          <h4 className="font-label text-label-md text-accent-light uppercase tracking-wider">
            Guest Policies
          </h4>
          <Link
            href="/privacy-policy"
            className="font-body text-body-md text-muted-on-dark hover:text-on-deep-indigo transition-colors duration-state-change"
          >
            Privacy Policy
          </Link>
          <Link
            href="/terms-and-conditions"
            className="font-body text-body-md text-muted-on-dark hover:text-on-deep-indigo transition-colors duration-state-change"
          >
            Terms &amp; Conditions
          </Link>
          <Link
            href="/cancellation-policy"
            className="font-body text-body-md text-muted-on-dark hover:text-on-deep-indigo transition-colors duration-state-change"
          >
            Cancellation Policy (72 hrs)
          </Link>
          <Link
            href="/refund-policy"
            className="font-body text-body-md text-muted-on-dark hover:text-on-deep-indigo transition-colors duration-state-change"
          >
            Refund Policy ({hotelData.policies.refundTimeline})
          </Link>
        </div>

        <div className="lg:col-span-3 flex flex-col gap-3">
          <h4 className="font-label text-label-md text-accent-light uppercase tracking-wider">
            Contact
          </h4>
          <TrackedLink
            href={hotelData.phoneHref}
            eventName="phone_click"
            eventParams={{ placement: 'footer' }}
            className="font-body text-body-md text-muted-on-dark hover:text-on-deep-indigo tabular-nums transition-colors duration-state-change"
          >
            {hotelData.phoneDisplay}
          </TrackedLink>
          <a
            href={hotelData.emailHref}
            className="font-body text-body-md text-muted-on-dark hover:text-on-deep-indigo transition-colors duration-state-change"
          >
            {hotelData.email}
          </a>
          <span className="font-body text-body-md text-muted-on-dark">
            Check-in {hotelData.policies.checkInTime} · Check-out {hotelData.policies.checkOutTime}
          </span>
        </div>
      </div>

      <div className="border-t border-on-deep-indigo/15 bg-deep-indigo/80">
        <div className="max-w-7xl mx-auto px-5 md:px-6 py-4 flex flex-wrap items-center justify-between gap-3">
          <span className="font-label text-label-md text-accent-light uppercase tracking-wider">
            Also Verified &amp; Bookable On:
          </span>
          <div className="flex flex-wrap items-center gap-2.5">
            <a
              href={hotelData.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-on-deep-indigo/20 text-xs font-label text-muted-on-dark hover:text-accent-light hover:border-accent-light transition-colors duration-state-change"
            >
              <span>Google ({hotelData.rating.ratingValue} ★)</span>
              <ExternalLink className="w-3 h-3" aria-hidden="true" />
            </a>
            {hotelData.otaLinks.map((ota) => (
              <a
                key={ota.label}
                href={ota.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-on-deep-indigo/20 text-xs font-label text-muted-on-dark hover:text-accent-light hover:border-accent-light transition-colors duration-state-change"
              >
                <span>{ota.label}</span>
                <ExternalLink className="w-3 h-3" aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className="border-t border-on-deep-indigo/15">
        <div className="max-w-7xl mx-auto px-5 md:px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-2 font-body text-body-md text-muted-on-dark">
          <span>
            &copy; {new Date().getFullYear()} {hotelData.name}, Rishikesh. All rights reserved.
          </span>
          <span>Muni Ki Reti · Near Janki Setu · PIN {hotelData.address.postalCode}</span>
        </div>
      </div>
    </footer>
  )
}
