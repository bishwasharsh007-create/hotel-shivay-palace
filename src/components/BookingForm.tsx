'use client'

import { useState, useEffect, useSyncExternalStore } from 'react'
import { usePathname, useSearchParams } from 'next/navigation'
import type { ReactElement, FormEvent, ChangeEvent } from 'react'
import {
  CheckCircle,
  MessageCircle,
  Copy,
  Check,
  Phone,
  Send,
  AlertCircle,
} from 'lucide-react'
import { STAY_PACKAGES, hotelData } from '@/data/hotel'
import { trackEvent } from '@/lib/analytics'

export interface BookingFormProps {
  roomOptions: readonly { slug: string; name: string; priceDisplay?: string }[]
  phoneDisplay: string
  phoneHref: string
  whatsappBaseUrl: string
  sourceLabel?: string
}

interface BookingFormState {
  name: string
  mobile: string
  email: string
  checkIn: string
  checkOut: string
  guests: string
  roomType: string
  specialRequests: string
}

interface SubmittedEnquiry {
  whatsappUrl: string
  summaryText: string
  forQueryKey: string
}

const initialFormState: BookingFormState = {
  name: '',
  mobile: '',
  email: '',
  checkIn: '',
  checkOut: '',
  guests: '2',
  roomType: '',
  specialRequests: '',
}

const emptySubscribe = (): (() => void) => () => {}
const getClientToday = (): string => new Date().toISOString().split('T')[0]
const getServerToday = (): string => ''

const calculateNights = (checkIn: string, checkOut: string): number => {
  const start = Date.parse(`${checkIn}T00:00:00Z`)
  const end = Date.parse(`${checkOut}T00:00:00Z`)
  if (Number.isNaN(start) || Number.isNaN(end) || end <= start) return 1
  return Math.max(1, Math.round((end - start) / 86_400_000))
}

const buildWhatsappSummary = (
  data: BookingFormState,
  checkIn: string,
  checkOut: string,
  guests: string,
  roomType: string,
  specialRequests: string,
  sourceLabel: string
): string => {
  return [
    `Hello ${hotelData.name}, I would like to enquire about a room booking:`,
    `- Name: ${data.name.trim()}`,
    `- Mobile: ${data.mobile.replace(/\s/g, '')}`,
    `- Email: ${data.email.trim() || 'Not provided'}`,
    `- Check-in: ${checkIn}`,
    `- Check-out: ${checkOut}`,
    `- Guests: ${guests}`,
    `- Preferred Room: ${roomType || 'Any available room'}`,
    `- Special Requests: ${specialRequests.trim() || 'None'}`,
    `- Source: ${sourceLabel}`,
  ].join('\n')
}

export const BookingForm = ({
  roomOptions,
  phoneDisplay,
  phoneHref,
  whatsappBaseUrl,
  sourceLabel = 'Homepage',
}: BookingFormProps): ReactElement => {
  const pathname = usePathname()
  const searchParams = useSearchParams()
  const roomParam = searchParams.get('room')
  const packageParam = searchParams.get('package')
  const customParam = searchParams.get('custom')
  const checkInParam = searchParams.get('checkIn')
  const checkOutParam = searchParams.get('checkOut')
  const guestsParam = searchParams.get('guests')
  const queryKey = `${roomParam ?? ''}|${packageParam ?? ''}|${customParam ?? ''}|${checkInParam ?? ''}|${checkOutParam ?? ''}|${guestsParam ?? ''}`

  const minDate = useSyncExternalStore(
    emptySubscribe,
    getClientToday,
    getServerToday
  )

  const [formData, setFormData] = useState<BookingFormState>(initialFormState)
  const [honeypot, setHoneypot] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitError, setSubmitError] = useState<string | null>(null)
  const [overrides, setOverrides] = useState<{
    queryKey: string
    roomType?: string
    checkIn?: string
    checkOut?: string
    guests?: string
    specialRequests?: string
  } | null>(null)
  const [submittedEnquiry, setSubmittedEnquiry] =
    useState<SubmittedEnquiry | null>(null)
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [copied, setCopied] = useState(false)

  const paramMatchedPackage =
    STAY_PACKAGES.find((pkg) => pkg.slug === packageParam) ?? null

  const paramMatchedRoom =
    roomOptions.find((room) => room.slug === roomParam)?.name ??
    paramMatchedPackage?.roomCategory ??
    ''

  const normalizedCustom = customParam?.trim() ? customParam.trim().slice(0, 600) : ''

  const paramDefaultSpecialRequests = paramMatchedPackage
    ? [
        `Interested in: ${paramMatchedPackage.title} (${paramMatchedPackage.durationLabel} - ₹${paramMatchedPackage.offerPriceDisplay}/Couple)`,
        ...(normalizedCustom ? [`Custom Preferences: ${normalizedCustom}`] : []),
      ].join('\n')
    : normalizedCustom
      ? `Custom Preferences: ${normalizedCustom}`
      : ''

  const currentOverrides =
    overrides && overrides.queryKey === queryKey ? overrides : null

  const selectedRoomType =
    currentOverrides?.roomType !== undefined
      ? currentOverrides.roomType
      : paramMatchedRoom || formData.roomType
  const selectedCheckIn =
    currentOverrides?.checkIn !== undefined
      ? currentOverrides.checkIn
      : checkInParam || formData.checkIn
  const selectedCheckOut =
    currentOverrides?.checkOut !== undefined
      ? currentOverrides.checkOut
      : checkOutParam || formData.checkOut
  const selectedGuests =
    currentOverrides?.guests !== undefined
      ? currentOverrides.guests
      : guestsParam || formData.guests
  const selectedSpecialRequests =
    currentOverrides?.specialRequests !== undefined
      ? currentOverrides.specialRequests
      : paramDefaultSpecialRequests || formData.specialRequests

  useEffect(() => {
    if (!paramMatchedRoom && !paramMatchedPackage && !normalizedCustom && !checkInParam && !checkOutParam) {
      return
    }
    const bookingElement = document.getElementById('booking')
    if (bookingElement) {
      bookingElement.scrollIntoView({ behavior: 'smooth' })
    }
  }, [paramMatchedRoom, paramMatchedPackage, normalizedCustom, checkInParam, checkOutParam])

  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {}

    if (!formData.name.trim()) {
      newErrors.name = 'Name is required'
    }

    const sanitizedMobile = formData.mobile.replace(/[\s+-]/g, '')
    const normalizedTenDigit =
      sanitizedMobile.startsWith('91') && sanitizedMobile.length === 12
        ? sanitizedMobile.slice(2)
        : sanitizedMobile

    if (!normalizedTenDigit) {
      newErrors.mobile = 'Mobile number is required'
    } else if (!/^[6-9]\d{9}$/.test(normalizedTenDigit)) {
      newErrors.mobile = 'Please enter a valid 10-digit Indian mobile number'
    }

    if (
      formData.email.trim() &&
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())
    ) {
      newErrors.email = 'Please enter a valid email address'
    }

    if (!selectedCheckIn) {
      newErrors.checkIn = 'Check-in date is required'
    } else if (minDate && selectedCheckIn < minDate) {
      newErrors.checkIn = 'Check-in date cannot be in the past'
    }

    if (!selectedCheckOut) {
      newErrors.checkOut = 'Check-out date is required'
    } else if (selectedCheckIn && selectedCheckOut <= selectedCheckIn) {
      newErrors.checkOut = 'Check-out must be after check-in'
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e: FormEvent<HTMLFormElement>): Promise<void> => {
    e.preventDefault()

    if (isSubmitting || !validateForm()) return

    const resolvedRoomType = selectedRoomType || 'Any available room'
    const resolvedGuests = Number(selectedGuests) || 2
    const nights = calculateNights(selectedCheckIn, selectedCheckOut)
    const sourcePage = pathname || '/'

    const summaryText = buildWhatsappSummary(
      formData,
      selectedCheckIn,
      selectedCheckOut,
      selectedGuests,
      selectedRoomType,
      selectedSpecialRequests,
      sourceLabel
    )
    const whatsappUrl = `${whatsappBaseUrl}?text=${encodeURIComponent(summaryText)}`

    setIsSubmitting(true)
    setSubmitError(null)

    try {
      const response = await fetch('/api/enquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: formData.name.trim(),
          mobile: formData.mobile.trim(),
          email: formData.email.trim(),
          checkIn: selectedCheckIn,
          checkOut: selectedCheckOut,
          guests: resolvedGuests,
          roomType: resolvedRoomType,
          specialRequests: selectedSpecialRequests.trim(),
          sourcePage,
          website: honeypot,
        }),
      })

      if (!response.ok) {
        const data = (await response.json().catch(() => ({}))) as { error?: string }
        setSubmitError(
          data.error ||
            'Could not send email enquiry right now. Please message us on WhatsApp or call reception.'
        )
        return
      }

      trackEvent('booking_form_submit', {
        room_type: resolvedRoomType,
        guests: resolvedGuests,
        nights,
        source_page: sourcePage,
      })

      setCopied(false)
      setSubmittedEnquiry({
        whatsappUrl,
        summaryText,
        forQueryKey: queryKey,
      })
    } catch {
      setSubmitError(
        'Network error while sending your enquiry. Please message us on WhatsApp or call reception.'
      )
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ): void => {
    const { name, value } = e.target
    if (
      name === 'roomType' ||
      name === 'checkIn' ||
      name === 'checkOut' ||
      name === 'guests' ||
      name === 'specialRequests'
    ) {
      setOverrides((prev) => ({
        ...(prev && prev.queryKey === queryKey ? prev : { queryKey }),
        queryKey,
        [name]: value,
      }))
    }
    setFormData((prev) => ({ ...prev, [name]: value }))
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }))
    }
    if (submitError) {
      setSubmitError(null)
    }
  }

  const activeSubmittedEnquiry =
    submittedEnquiry && submittedEnquiry.forQueryKey === queryKey
      ? submittedEnquiry
      : null

  const handleCopySummary = async (): Promise<void> => {
    if (!activeSubmittedEnquiry) return
    try {
      await navigator.clipboard.writeText(activeSubmittedEnquiry.summaryText)
      setCopied(true)
      setTimeout(() => setCopied(false), 2500)
    } catch {
      setCopied(false)
    }
  }

  if (activeSubmittedEnquiry) {
    return (
      <div className="py-4 text-center">
        <div className="w-16 h-16 rounded-full bg-pine-soft flex items-center justify-center mx-auto mb-5">
          <CheckCircle className="w-8 h-8 text-pine" aria-hidden="true" />
        </div>
        <h3 className="font-headline text-headline-md text-primary mb-3">
          Booking Enquiry Sent
        </h3>
        <p className="font-body text-body-md text-muted mb-6">
          Thank you—your stay details have been sent to our reception team. We typically respond
          within 2 hours. You can also message us directly on WhatsApp if you prefer.
        </p>

        <div className="flex flex-col sm:flex-row gap-3 justify-center mb-6">
          <a
            href={activeSubmittedEnquiry.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackEvent('whatsapp_click', { placement: 'booking_fallback' })}
            className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-pine text-on-pine hover:bg-deep-indigo transition-colors font-label text-label-lg"
          >
            <MessageCircle className="w-5 h-5" aria-hidden="true" />
            <span>Also Message on WhatsApp</span>
          </a>

          <button
            type="button"
            onClick={handleCopySummary}
            className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-primary text-on-primary hover:bg-deep-indigo transition-colors font-label text-label-lg"
          >
            {copied ? (
              <>
                <Check className="w-5 h-5" aria-hidden="true" />
                <span>Copied Summary</span>
              </>
            ) : (
              <>
                <Copy className="w-5 h-5" aria-hidden="true" />
                <span>Copy Booking Summary</span>
              </>
            )}
          </button>
        </div>

        <p className="font-body text-body-md text-muted mb-6">
          Prefer a direct call? Reach our 24x7 desk at{' '}
          <a
            href={phoneHref}
            onClick={() => trackEvent('phone_click', { placement: 'contact' })}
            className="text-primary font-semibold inline-flex items-center gap-1 tabular-nums"
          >
            <Phone className="w-4 h-4" aria-hidden="true" />
            {phoneDisplay}
          </a>
        </p>

        <button
          type="button"
          onClick={() => {
            setSubmittedEnquiry(null)
            setFormData(initialFormState)
            setOverrides(null)
            setCopied(false)
          }}
          className="btn-primary"
        >
          Make Another Enquiry
        </button>
      </div>
    )
  }

  return (
    <form id="booking-form" onSubmit={handleSubmit} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
      <div className="sr-only" aria-hidden="true">
        <label htmlFor="website">Website</label>
        <input
          type="text"
          id="website"
          name="website"
          tabIndex={-1}
          autoComplete="off"
          value={honeypot}
          onChange={(e) => setHoneypot(e.target.value)}
        />
      </div>
      <label className="flex flex-col gap-1.5">
        <span className="font-label text-label-md text-primary">Full Name *</span>
        <input
          type="text"
          id="name"
          name="name"
          value={formData.name}
          onChange={handleChange}
          className={`w-full rounded-DEFAULT border bg-surface px-3.5 py-2.5 text-body-md text-on-surface focus:border-primary focus:ring-1 focus:ring-primary ${
            errors.name ? 'border-error' : 'border-outline'
          }`}
          placeholder="e.g. Priya Sharma"
        />
        {errors.name && <span className="text-error text-label-md">{errors.name}</span>}
      </label>

      <label className="flex flex-col gap-1.5">
        <span className="font-label text-label-md text-primary">Mobile Number *</span>
        <input
          type="tel"
          id="mobile"
          name="mobile"
          value={formData.mobile}
          onChange={handleChange}
          inputMode="tel"
          className={`w-full rounded-DEFAULT border bg-surface px-3.5 py-2.5 text-body-md text-on-surface focus:border-primary focus:ring-1 focus:ring-primary ${
            errors.mobile ? 'border-error' : 'border-outline'
          }`}
          placeholder="+91 98765 43210"
        />
        {errors.mobile && <span className="text-error text-label-md">{errors.mobile}</span>}
      </label>

      <label className="flex flex-col gap-1.5">
        <span className="font-label text-label-md text-primary">Email</span>
        <input
          type="email"
          id="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          className={`w-full rounded-DEFAULT border bg-surface px-3.5 py-2.5 text-body-md text-on-surface focus:border-primary focus:ring-1 focus:ring-primary ${
            errors.email ? 'border-error' : 'border-outline'
          }`}
          placeholder="you@example.com"
        />
        {errors.email && <span className="text-error text-label-md">{errors.email}</span>}
      </label>

      <label className="flex flex-col gap-1.5">
        <span className="font-label text-label-md text-primary">Guests</span>
        <select
          id="guests"
          name="guests"
          value={selectedGuests}
          onChange={handleChange}
          className="w-full rounded-DEFAULT border border-outline bg-surface px-3.5 py-2.5 text-body-md text-on-surface focus:border-primary focus:ring-1 focus:ring-primary"
        >
          {[1, 2, 3, 4, 5, 6].map((num) => (
            <option key={num} value={String(num)}>
              {num} {num === 1 ? 'Guest' : 'Guests'}
            </option>
          ))}
        </select>
      </label>

      <label className="flex flex-col gap-1.5">
        <span className="font-label text-label-md text-primary">Check-in *</span>
        <input
          type="date"
          id="checkIn"
          name="checkIn"
          value={selectedCheckIn}
          onChange={handleChange}
          min={minDate || undefined}
          className={`w-full rounded-DEFAULT border bg-surface px-3.5 py-2.5 text-body-md text-on-surface focus:border-primary focus:ring-1 focus:ring-primary ${
            errors.checkIn ? 'border-error' : 'border-outline'
          }`}
        />
        {errors.checkIn && <span className="text-error text-label-md">{errors.checkIn}</span>}
      </label>

      <label className="flex flex-col gap-1.5">
        <span className="font-label text-label-md text-primary">Check-out *</span>
        <input
          type="date"
          id="checkOut"
          name="checkOut"
          value={selectedCheckOut}
          onChange={handleChange}
          min={selectedCheckIn || minDate || undefined}
          className={`w-full rounded-DEFAULT border bg-surface px-3.5 py-2.5 text-body-md text-on-surface focus:border-primary focus:ring-1 focus:ring-primary ${
            errors.checkOut ? 'border-error' : 'border-outline'
          }`}
        />
        {errors.checkOut && <span className="text-error text-label-md">{errors.checkOut}</span>}
      </label>

      <label className="sm:col-span-2 flex flex-col gap-1.5">
        <span className="font-label text-label-md text-primary">Preferred Room Type</span>
        <select
          id="roomType"
          name="roomType"
          value={selectedRoomType}
          onChange={handleChange}
          className="w-full rounded-DEFAULT border border-outline bg-surface px-3.5 py-2.5 text-body-md text-on-surface focus:border-primary focus:ring-1 focus:ring-primary"
        >
          <option value="">Select room type (optional)</option>
          {roomOptions.map((room) => (
            <option key={room.slug} value={room.name}>
              {room.name}
              {room.priceDisplay ? ` — ₹${room.priceDisplay} / night` : ''}
            </option>
          ))}
        </select>
      </label>

      <label className="sm:col-span-2 flex flex-col gap-1.5">
        <span className="font-label text-label-md text-primary">Special Requests</span>
        <textarea
          id="specialRequests"
          name="specialRequests"
          value={selectedSpecialRequests}
          onChange={handleChange}
          rows={2}
          className="w-full rounded-DEFAULT border border-outline bg-surface px-3.5 py-2.5 text-body-md text-on-surface focus:border-primary focus:ring-1 focus:ring-primary resize-none"
          placeholder="Early check-in, airport pickup from Dehradun, or rooftop dinner table..."
        />
      </label>

      <div className="sm:col-span-2 flex flex-col gap-3 pt-2">
        {submitError && (
          <div
            role="alert"
            className="rounded-DEFAULT border border-error/40 bg-error/10 text-error px-4 py-3 flex flex-col gap-2 text-body-md"
          >
            <div className="flex items-start gap-2">
              <AlertCircle className="w-4 h-4 shrink-0 mt-1" aria-hidden="true" />
              <span>{submitError}</span>
            </div>
            <div className="flex flex-wrap gap-3 pl-6">
              <a
                href={`${whatsappBaseUrl}?text=${encodeURIComponent(
                  buildWhatsappSummary(
                    formData,
                    selectedCheckIn,
                    selectedCheckOut,
                    selectedGuests,
                    selectedRoomType,
                    selectedSpecialRequests,
                    sourceLabel
                  )
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent('whatsapp_click', { placement: 'booking_fallback' })}
                className="font-semibold underline"
              >
                Send on WhatsApp instead
              </a>
              <a
                href={phoneHref}
                onClick={() => trackEvent('phone_click', { placement: 'contact' })}
                className="font-semibold underline tabular-nums"
              >
                Call {phoneDisplay}
              </a>
            </div>
          </div>
        )}

        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-accent text-on-accent hover:bg-accent-hover disabled:opacity-60 transition-colors duration-state-change font-label text-label-lg"
        >
          <Send className="w-4 h-4" aria-hidden="true" />
          <span>{isSubmitting ? 'Sending Enquiry...' : 'Send Booking Enquiry'}</span>
        </button>
        <p className="font-body text-body-md text-muted text-center">
          2-hour response guarantee · Free cancellation up to {hotelData.policies.freeCancellationWindow} · Refunds in {hotelData.policies.refundTimeline}
        </p>
      </div>
    </form>
  )
}
