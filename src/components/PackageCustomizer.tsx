'use client'

import { useState, useSyncExternalStore } from 'react'
import Link from 'next/link'
import type { ReactElement } from 'react'
import { Check, FileText, MessageCircle, SlidersHorizontal } from 'lucide-react'
import { trackEvent } from '@/lib/analytics'

export interface PackageCustomizerProps {
  slug: string
  name: string
  duration: string
  basePriceDisplay: string
  includedRoom: string
  includedScootyDays: number
  sourcePage: string
}

const emptySubscribe = (): (() => void) => () => {}
const getClientToday = (): string => new Date().toISOString().split('T')[0]
const getServerToday = (): string => ''

const ADDON_OPTIONS = [
  'Honeymoon / Anniversary Room Decor',
  'Extra Adult / Child Bed',
  'Early Check-in / Late Check-out Request',
  'River Rafting / Local Sightseeing Assistance',
] as const

export const PackageCustomizer = ({
  slug,
  name,
  duration,
  basePriceDisplay,
  includedRoom,
  includedScootyDays,
  sourcePage,
}: PackageCustomizerProps): ReactElement => {
  const minDate = useSyncExternalStore(
    emptySubscribe,
    getClientToday,
    getServerToday
  )

  const defaultRoomLabel = `Keep Included Room (${includedRoom})`
  const defaultDurationLabel = `Keep Base Nights (${duration})`
  const defaultTransportLabel = `Keep Included Rented Scooty (${includedScootyDays} Days)`

  const [roomChoice, setRoomChoice] = useState(defaultRoomLabel)
  const [durationChoice, setDurationChoice] = useState(defaultDurationLabel)
  const [transportChoice, setTransportChoice] = useState(defaultTransportLabel)
  const [mealChoice, setMealChoice] = useState('Regular Pure Veg (Breakfast & Dinner)')
  const [selectedAddons, setSelectedAddons] = useState<string[]>([])
  const [checkInDate, setCheckInDate] = useState('')
  const [note, setNote] = useState('')

  const roomOptions = [
    defaultRoomLabel,
    'Upgrade to Premium Room',
    'Upgrade to Premium with Window',
    'Downgrade to Standard Room (Budget)',
  ]

  const durationOptions = [
    defaultDurationLabel,
    '+1 Extra Night',
    '+2 Extra Nights',
  ]

  const transportOptions = [
    defaultTransportLabel,
    'Switch to Private Cab Sightseeing',
    'Room + Meals Only (No Scooty)',
  ]

  const mealOptions = [
    'Regular Pure Veg (Breakfast & Dinner)',
    'Jain / No-Onion-Garlic Pure Veg',
    'Breakfast Only',
  ]

  const toggleAddon = (addon: string): void => {
    setSelectedAddons((prev) =>
      prev.includes(addon) ? prev.filter((item) => item !== addon) : [...prev, addon]
    )
  }

  const addonSummary = selectedAddons.length > 0 ? selectedAddons.join(', ') : 'None'

  const whatsappText = [
    `Hello Hotel Shivay Palace, I want a custom quote for:`,
    `- Base Package: ${name} (${duration} — Base ₹${basePriceDisplay}/Couple)`,
    `- Room Preference: ${roomChoice}`,
    `- Duration: ${durationChoice}`,
    `- Transport: ${transportChoice}`,
    `- 100% Pure Veg Meals: ${mealChoice}`,
    `- Add-ons: ${addonSummary}`,
    ...(checkInDate ? [`- Preferred Check-in: ${checkInDate}`] : []),
    ...(note.trim() ? [`- Note: ${note.trim()}`] : []),
  ].join('\n')

  const whatsappHref = `https://wa.me/918006617733?text=${encodeURIComponent(whatsappText)}`

  const customParamSummary = [
    `Room: ${roomChoice}`,
    `Duration: ${durationChoice}`,
    `Transport: ${transportChoice}`,
    `Meals: ${mealChoice}`,
    ...(selectedAddons.length > 0 ? [`Add-ons: ${addonSummary}`] : []),
    ...(note.trim() ? [`Note: ${note.trim()}`] : []),
  ].join(' | ')

  const formParams = new URLSearchParams({
    package: slug,
    custom: customParamSummary,
  })
  if (checkInDate) {
    formParams.set('checkIn', checkInDate)
  }
  const formHref = `/contact?${formParams.toString()}#booking`

  return (
    <div className="bg-surface-elevated border border-outline rounded-2xl p-6 md:p-8 shadow-sm flex flex-col gap-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-outline pb-4">
        <div className="flex items-center gap-2.5">
          <div className="w-10 h-10 rounded-xl bg-pine-soft flex items-center justify-center shrink-0">
            <SlidersHorizontal className="w-5 h-5 text-pine" aria-hidden="true" />
          </div>
          <div>
            <h3 className="font-headline text-headline-md text-primary">
              Tailor {name} ({duration})
            </h3>
            <p className="font-body text-body-md text-muted">
              Base Offer: ₹{basePriceDisplay}/Couple · Customize room, nights, transport &amp; meals
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <label className="flex flex-col gap-1.5">
          <span className="font-label text-label-md text-primary">Room Choice</span>
          <select
            value={roomChoice}
            onChange={(e) => setRoomChoice(e.target.value)}
            className="w-full rounded-DEFAULT border border-outline bg-surface px-3.5 py-2.5 text-body-md text-on-surface focus:border-primary focus:ring-1 focus:ring-primary"
          >
            {roomOptions.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </label>

        <label className="flex flex-col gap-1.5">
          <span className="font-label text-label-md text-primary">Duration Adjustment</span>
          <select
            value={durationChoice}
            onChange={(e) => setDurationChoice(e.target.value)}
            className="w-full rounded-DEFAULT border border-outline bg-surface px-3.5 py-2.5 text-body-md text-on-surface focus:border-primary focus:ring-1 focus:ring-primary"
          >
            {durationOptions.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </label>

        <label className="flex flex-col gap-1.5">
          <span className="font-label text-label-md text-primary">Local Transport</span>
          <select
            value={transportChoice}
            onChange={(e) => setTransportChoice(e.target.value)}
            className="w-full rounded-DEFAULT border border-outline bg-surface px-3.5 py-2.5 text-body-md text-on-surface focus:border-primary focus:ring-1 focus:ring-primary"
          >
            {transportOptions.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </label>

        <label className="flex flex-col gap-1.5">
          <span className="font-label text-label-md text-primary">100% Pure Veg Meal Preference</span>
          <select
            value={mealChoice}
            onChange={(e) => setMealChoice(e.target.value)}
            className="w-full rounded-DEFAULT border border-outline bg-surface px-3.5 py-2.5 text-body-md text-on-surface focus:border-primary focus:ring-1 focus:ring-primary"
          >
            {mealOptions.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </label>
      </div>

      <div className="flex flex-col gap-2.5">
        <span className="font-label text-label-md text-primary">Optional Add-ons</span>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {ADDON_OPTIONS.map((addon) => {
            const active = selectedAddons.includes(addon)
            return (
              <button
                key={addon}
                type="button"
                onClick={() => toggleAddon(addon)}
                aria-pressed={active}
                className={`flex items-center gap-2.5 text-left px-4 py-3 rounded-xl border font-body text-body-md transition-colors duration-state-change ${
                  active
                    ? 'bg-pine-soft/70 border-pine text-primary font-semibold'
                    : 'bg-surface border-outline text-on-surface hover:border-primary'
                }`}
              >
                <span
                  className={`w-4 h-4 rounded flex items-center justify-center shrink-0 border ${
                    active ? 'bg-pine border-pine text-white' : 'border-outline bg-surface-elevated'
                  }`}
                >
                  {active && <Check className="w-3 h-3" aria-hidden="true" />}
                </span>
                <span>{addon}</span>
              </button>
            )
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <label className="flex flex-col gap-1.5">
          <span className="font-label text-label-md text-primary">Check-in Date (Optional)</span>
          <input
            type="date"
            value={checkInDate}
            min={minDate || undefined}
            onChange={(e) => setCheckInDate(e.target.value)}
            className="w-full rounded-DEFAULT border border-outline bg-surface px-3.5 py-2.5 text-body-md text-on-surface focus:border-primary focus:ring-1 focus:ring-primary"
          />
        </label>

        <label className="flex flex-col gap-1.5">
          <span className="font-label text-label-md text-primary">Short Note (Optional)</span>
          <input
            type="text"
            value={note}
            maxLength={200}
            onChange={(e) => setNote(e.target.value)}
            placeholder="e.g. Anniversary trip, late arrival, rooftop table..."
            className="w-full rounded-DEFAULT border border-outline bg-surface px-3.5 py-2.5 text-body-md text-on-surface focus:border-primary focus:ring-1 focus:ring-primary"
          />
        </label>
      </div>

      <p className="bg-surface-container border border-outline rounded-xl px-4 py-3 font-body text-body-md text-muted">
        Every package is 100% customizable to your trip plan. Final revised tariff is confirmed
        directly by our front desk on WhatsApp before booking.
      </p>

      <div className="flex flex-col sm:flex-row gap-3">
        <a
          href={whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => trackEvent('whatsapp_click', { placement: 'package_customizer' })}
          className="flex-1 inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-accent text-on-accent hover:bg-accent-hover transition-colors duration-state-change font-label text-label-lg"
        >
          <MessageCircle className="w-5 h-5" aria-hidden="true" />
          <span>Get Custom Quote on WhatsApp</span>
        </a>
        <Link
          href={formHref}
          onClick={() =>
            trackEvent('package_custom_enquire', {
              package_slug: slug,
              source_page: sourcePage,
            })
          }
          className="flex-1 inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full border border-outline bg-surface text-primary hover:border-primary transition-colors duration-state-change font-label text-label-lg"
        >
          <FileText className="w-5 h-5" aria-hidden="true" />
          <span>Send via Enquiry Form</span>
        </Link>
      </div>
    </div>
  )
}
