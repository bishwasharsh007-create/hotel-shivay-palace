import { NextResponse, type NextRequest } from 'next/server'
import { hotelData } from '@/data/hotel'

interface RawEnquiryPayload {
  name?: unknown
  mobile?: unknown
  email?: unknown
  checkIn?: unknown
  checkOut?: unknown
  guests?: unknown
  roomType?: unknown
  specialRequests?: unknown
  sourcePage?: unknown
  website?: unknown
}

interface ValidatedEnquiry {
  name: string
  mobile: string
  email: string
  checkIn: string
  checkOut: string
  nights: number
  guests: number
  roomType: string
  specialRequests: string
  sourcePage: string
}

const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000
const RATE_LIMIT_MAX_REQUESTS = 5
const rateLimitStore = new Map<string, number[]>()

const getClientIp = (request: NextRequest): string => {
  const forwardedFor = request.headers.get('x-forwarded-for')
  if (forwardedFor) {
    const firstIp = forwardedFor.split(',')[0]?.trim()
    if (firstIp) return firstIp
  }
  const realIp = request.headers.get('x-real-ip')?.trim()
  return realIp || 'unknown'
}

const isRateLimited = (ip: string): boolean => {
  const now = Date.now()
  const cutoff = now - RATE_LIMIT_WINDOW_MS

  if (rateLimitStore.size > 500) {
    for (const [key, timestamps] of rateLimitStore.entries()) {
      const active = timestamps.filter((ts) => ts > cutoff)
      if (active.length === 0) {
        rateLimitStore.delete(key)
      } else {
        rateLimitStore.set(key, active)
      }
    }
  }

  const recent = (rateLimitStore.get(ip) ?? []).filter((ts) => ts > cutoff)
  if (recent.length >= RATE_LIMIT_MAX_REQUESTS) {
    rateLimitStore.set(ip, recent)
    return true
  }

  recent.push(now)
  rateLimitStore.set(ip, recent)
  return false
}

const getIstToday = (): string =>
  new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Asia/Kolkata',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(new Date())

const isIsoDate = (value: string): boolean => {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false
  const [y, m, d] = value.split('-').map(Number)
  const date = new Date(Date.UTC(y, m - 1, d))
  return (
    date.getUTCFullYear() === y &&
    date.getUTCMonth() === m - 1 &&
    date.getUTCDate() === d
  )
}

const computeNights = (checkIn: string, checkOut: string): number => {
  const start = Date.parse(`${checkIn}T00:00:00Z`)
  const end = Date.parse(`${checkOut}T00:00:00Z`)
  return Math.max(1, Math.round((end - start) / 86_400_000))
}

const normalizeIndianMobile = (raw: string): string | null => {
  const stripped = raw.replace(/[\s+-]/g, '')
  const normalized =
    stripped.startsWith('91') && stripped.length === 12
      ? stripped.slice(2)
      : stripped
  return /^[6-9]\d{9}$/.test(normalized) ? normalized : null
}

const escapeHtml = (value: string): string =>
  value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')

const validatePayload = (
  body: RawEnquiryPayload
): { ok: true; data: ValidatedEnquiry } | { ok: false; error: string } => {
  const name = typeof body.name === 'string' ? body.name.trim() : ''
  if (name.length < 2 || name.length > 100) {
    return { ok: false, error: 'Please provide a valid full name (2–100 characters).' }
  }

  const rawMobile = typeof body.mobile === 'string' ? body.mobile : ''
  const mobile = normalizeIndianMobile(rawMobile)
  if (!mobile) {
    return { ok: false, error: 'Please provide a valid 10-digit Indian mobile number.' }
  }

  const email = typeof body.email === 'string' ? body.email.trim() : ''
  if (email && (email.length > 160 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))) {
    return { ok: false, error: 'Please provide a valid email address.' }
  }

  const checkIn = typeof body.checkIn === 'string' ? body.checkIn.trim() : ''
  const checkOut = typeof body.checkOut === 'string' ? body.checkOut.trim() : ''
  if (!isIsoDate(checkIn) || !isIsoDate(checkOut)) {
    return { ok: false, error: 'Valid check-in and check-out dates are required.' }
  }

  const todayIst = getIstToday()
  if (checkIn < todayIst) {
    return { ok: false, error: 'Check-in date cannot be in the past.' }
  }
  if (checkOut <= checkIn) {
    return { ok: false, error: 'Check-out date must be after check-in date.' }
  }

  const rawGuests = Number(body.guests)
  if (!Number.isInteger(rawGuests) || rawGuests < 1 || rawGuests > 6) {
    return { ok: false, error: 'Guests must be between 1 and 6.' }
  }

  const roomType =
    typeof body.roomType === 'string' && body.roomType.trim()
      ? body.roomType.trim().slice(0, 80)
      : 'Any available room'

  const specialRequests =
    typeof body.specialRequests === 'string'
      ? body.specialRequests.trim().slice(0, 1000)
      : ''

  const sourcePage =
    typeof body.sourcePage === 'string' && body.sourcePage.trim()
      ? body.sourcePage.trim().slice(0, 100)
      : '/'

  return {
    ok: true,
    data: {
      name,
      mobile,
      email,
      checkIn,
      checkOut,
      nights: computeNights(checkIn, checkOut),
      guests: rawGuests,
      roomType,
      specialRequests,
      sourcePage,
    },
  }
}

const sendViaResend = async (
  enquiry: ValidatedEnquiry,
  apiKey: string
): Promise<boolean> => {
  const from =
    process.env.RESEND_FROM_EMAIL?.trim() ||
    `${hotelData.name} <onboarding@resend.dev>`
  const to = process.env.LEAD_TO_EMAIL?.trim() || hotelData.email

  const subject = `[Booking Enquiry] ${enquiry.name} · ${enquiry.roomType} (${enquiry.checkIn} to ${enquiry.checkOut})`

  const text = [
    `New Website Booking Enquiry — ${hotelData.name}`,
    `Name: ${enquiry.name}`,
    `Mobile: +91 ${enquiry.mobile}`,
    `Email: ${enquiry.email || 'Not provided'}`,
    `Check-in: ${enquiry.checkIn}`,
    `Check-out: ${enquiry.checkOut} (${enquiry.nights} night${enquiry.nights === 1 ? '' : 's'})`,
    `Guests: ${enquiry.guests}`,
    `Room Type: ${enquiry.roomType}`,
    `Special Requests: ${enquiry.specialRequests || 'None'}`,
    `Source Page: ${enquiry.sourcePage}`,
    `Captured At: ${new Date().toISOString()}`,
  ].join('\n')

  const html = `
    <h2>New Website Booking Enquiry — ${escapeHtml(hotelData.name)}</h2>
    <table cellpadding="6" cellspacing="0" border="1" style="border-collapse:collapse;font-family:sans-serif;font-size:14px;">
      <tr><td><strong>Name</strong></td><td>${escapeHtml(enquiry.name)}</td></tr>
      <tr><td><strong>Mobile</strong></td><td>+91 ${escapeHtml(enquiry.mobile)}</td></tr>
      <tr><td><strong>Email</strong></td><td>${escapeHtml(enquiry.email || 'Not provided')}</td></tr>
      <tr><td><strong>Check-in</strong></td><td>${escapeHtml(enquiry.checkIn)}</td></tr>
      <tr><td><strong>Check-out</strong></td><td>${escapeHtml(enquiry.checkOut)} (${enquiry.nights} nights)</td></tr>
      <tr><td><strong>Guests</strong></td><td>${enquiry.guests}</td></tr>
      <tr><td><strong>Room Type</strong></td><td>${escapeHtml(enquiry.roomType)}</td></tr>
      <tr><td><strong>Special Requests</strong></td><td>${escapeHtml(enquiry.specialRequests || 'None')}</td></tr>
      <tr><td><strong>Source Page</strong></td><td>${escapeHtml(enquiry.sourcePage)}</td></tr>
    </table>
  `

  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      from,
      to: [to],
      ...(enquiry.email ? { reply_to: enquiry.email } : {}),
      subject,
      text,
      html,
    }),
    signal: AbortSignal.timeout(4500),
  })

  if (!res.ok) {
    const errorBody = await res.text().catch(() => '')
    console.error('[api/enquiry] Resend rejected request:', res.status, errorBody)
    return false
  }

  return true
}

const sendViaWebhook = async (
  enquiry: ValidatedEnquiry,
  webhookUrl: string
): Promise<boolean> => {
  const res = await fetch(webhookUrl, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      timestamp: new Date().toISOString(),
      hotelName: hotelData.name,
      ...enquiry,
    }),
    signal: AbortSignal.timeout(4000),
  })

  if (!res.ok) {
    const errorBody = await res.text().catch(() => '')
    console.error('[api/enquiry] Webhook rejected request:', res.status, errorBody)
    return false
  }

  return true
}

export const POST = async (request: NextRequest): Promise<NextResponse> => {
  const clientIp = getClientIp(request)
  if (isRateLimited(clientIp)) {
    return NextResponse.json(
      { ok: false, error: 'Too many requests. Please wait a few minutes or call reception.' },
      { status: 429 }
    )
  }

  let body: RawEnquiryPayload
  try {
    body = (await request.json()) as RawEnquiryPayload
  } catch {
    return NextResponse.json(
      { ok: false, error: 'Invalid JSON request body.' },
      { status: 400 }
    )
  }

  if (typeof body.website === 'string' && body.website.trim().length > 0) {
    return NextResponse.json({ ok: true, accepted: true }, { status: 200 })
  }

  const validation = validatePayload(body)
  if (!validation.ok) {
    return NextResponse.json(
      { ok: false, error: validation.error },
      { status: 400 }
    )
  }

  const resendApiKey = process.env.RESEND_API_KEY?.trim()
  const webhookUrl = process.env.LEAD_WEBHOOK_URL?.trim()

  if (!resendApiKey && !webhookUrl) {
    console.warn('[api/enquiry] No lead sink env var configured (RESEND_API_KEY / LEAD_WEBHOOK_URL).', {
      roomType: validation.data.roomType,
      nights: validation.data.nights,
      sourcePage: validation.data.sourcePage,
    })
    return NextResponse.json(
      { ok: true, sink: 'unconfigured' },
      { status: 202 }
    )
  }

  const tasks: Promise<boolean>[] = []
  if (resendApiKey) tasks.push(sendViaResend(validation.data, resendApiKey))
  if (webhookUrl) tasks.push(sendViaWebhook(validation.data, webhookUrl))

  const results = await Promise.allSettled(tasks)
  const anyDelivered = results.some(
    (result) => result.status === 'fulfilled' && result.value
  )

  if (!anyDelivered) {
    return NextResponse.json(
      { ok: false, error: 'Lead backup delivery failed.' },
      { status: 502 }
    )
  }

  return NextResponse.json({ ok: true }, { status: 200 })
}
