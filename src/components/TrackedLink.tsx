'use client'

import Link from 'next/link'
import type { ReactElement, ReactNode } from 'react'
import {
  trackEvent,
  type AnalyticsEventMap,
  type AnalyticsEventName,
} from '@/lib/analytics'

export interface TrackedLinkProps<K extends AnalyticsEventName = AnalyticsEventName> {
  href: string
  eventName: K
  eventParams: AnalyticsEventMap[K]
  className?: string
  target?: string
  rel?: string
  ariaLabel?: string
  children: ReactNode
}

const isExternalHref = (href: string): boolean =>
  href.startsWith('http://') ||
  href.startsWith('https://') ||
  href.startsWith('tel:') ||
  href.startsWith('mailto:')

export const TrackedLink = <K extends AnalyticsEventName>({
  href,
  eventName,
  eventParams,
  className,
  target,
  rel,
  ariaLabel,
  children,
}: TrackedLinkProps<K>): ReactElement => {
  const handleClick = (): void => {
    trackEvent(eventName, eventParams)
  }

  if (isExternalHref(href)) {
    return (
      <a
        href={href}
        onClick={handleClick}
        className={className}
        target={target}
        rel={rel}
        aria-label={ariaLabel}
      >
        {children}
      </a>
    )
  }

  return (
    <Link
      href={href}
      onClick={handleClick}
      className={className}
      aria-label={ariaLabel}
    >
      {children}
    </Link>
  )
}
