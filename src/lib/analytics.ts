import { sendGAEvent } from '@next/third-parties/google'

export type WhatsappPlacement =
  | 'header'
  | 'booking_fallback'
  | 'rooftop_cta'
  | 'contact'
  | 'janki_setu_cta'
  | 'yatra_group_cta'
  | 'travel_guide_cta'
  | 'packages_card'
  | 'packages_cta'
  | 'package_customizer'

export type PhonePlacement = 'header' | 'contact' | 'footer'

export interface AnalyticsEventMap {
  booking_form_submit: {
    room_type: string
    guests: number
    nights: number
    source_page: string
  }
  whatsapp_click: {
    placement: WhatsappPlacement
  }
  phone_click: {
    placement: PhonePlacement
  }
  room_enquire_click: {
    room_slug: string
    source_page: string
  }
  package_enquire_click: {
    package_slug: string
    source_page: string
  }
  package_custom_enquire: {
    package_slug: string
    source_page: string
  }
  directions_click: {
    source_page: string
  }
}

export type AnalyticsEventName = keyof AnalyticsEventMap

type GtagFn = (
  command: 'event' | 'config' | 'js',
  targetOrEvent: string | Date,
  params?: Record<string, string | number | boolean>
) => void

type FbqFn = (
  command: 'track' | 'trackCustom' | 'init',
  eventName: string,
  params?: Record<string, unknown>
) => void

interface AnalyticsWindow extends Window {
  gtag?: GtagFn
  fbq?: FbqFn
}

const dispatchMetaEvent = <K extends AnalyticsEventName>(
  fbq: FbqFn,
  eventName: K,
  params: AnalyticsEventMap[K]
): void => {
  switch (eventName) {
    case 'booking_form_submit': {
      const p = params as AnalyticsEventMap['booking_form_submit']
      fbq('track', 'Lead', {
        content_name: p.room_type,
        num_items: p.nights,
      })
      return
    }
    case 'whatsapp_click': {
      const p = params as AnalyticsEventMap['whatsapp_click']
      fbq('track', 'Contact', {
        content_category: 'whatsapp',
        placement: p.placement,
      })
      return
    }
    case 'phone_click': {
      const p = params as AnalyticsEventMap['phone_click']
      fbq('track', 'Contact', {
        content_category: 'phone',
        placement: p.placement,
      })
      return
    }
    case 'room_enquire_click': {
      const p = params as AnalyticsEventMap['room_enquire_click']
      fbq('track', 'InitiateCheckout', {
        content_ids: [p.room_slug],
        content_type: 'hotel_room',
      })
      return
    }
    case 'package_enquire_click': {
      const p = params as AnalyticsEventMap['package_enquire_click']
      fbq('track', 'InitiateCheckout', {
        content_ids: [p.package_slug],
        content_type: 'hotel_package',
      })
      return
    }
    case 'package_custom_enquire': {
      const p = params as AnalyticsEventMap['package_custom_enquire']
      fbq('track', 'InitiateCheckout', {
        content_ids: [p.package_slug],
        content_type: 'hotel_package_custom',
      })
      return
    }
    case 'directions_click': {
      const p = params as AnalyticsEventMap['directions_click']
      fbq('track', 'FindLocation', {
        source_page: p.source_page,
      })
      return
    }
  }
}

export const trackEvent = <K extends AnalyticsEventName>(
  eventName: K,
  params: AnalyticsEventMap[K]
): void => {
  if (typeof window === 'undefined') return

  const win = window as AnalyticsWindow

  if (typeof win.gtag === 'function') {
    win.gtag('event', eventName, params)
  } else if (Array.isArray(win.dataLayer)) {
    sendGAEvent('event', eventName, params)
  }

  if (typeof win.fbq === 'function') {
    dispatchMetaEvent(win.fbq, eventName, params)
  }
}
