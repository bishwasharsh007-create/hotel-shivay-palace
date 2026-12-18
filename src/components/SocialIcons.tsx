import type { ReactElement } from 'react'

export interface BrandIconProps {
  className?: string
}

export const FacebookIcon = ({ className = 'w-4 h-4' }: BrandIconProps): ReactElement => {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="12" cy="12" r="12" fill="#1877F2" />
      <path
        fill="#FFFFFF"
        d="M15.12 13.5l.47-3.04h-2.92V8.49c0-.83.41-1.64 1.72-1.64h1.33V4.26s-1.21-.21-2.36-.21c-2.41 0-3.99 1.46-3.99 4.11v2.3H6.7v3.04h2.67V22h3.3v-8.5h2.45z"
      />
    </svg>
  )
}

export const InstagramIcon = ({ className = 'w-4 h-4' }: BrandIconProps): ReactElement => {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
      <defs>
        <linearGradient id="ig-brand-grad" x1="0%" y1="100%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#F58529" />
          <stop offset="50%" stopColor="#DD2A7B" />
          <stop offset="100%" stopColor="#8134AF" />
        </linearGradient>
      </defs>
      <rect width="24" height="24" rx="6" fill="url(#ig-brand-grad)" />
      <rect
        x="5"
        y="5"
        width="14"
        height="14"
        rx="4"
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="1.9"
      />
      <circle cx="12" cy="12" r="3.2" fill="none" stroke="#FFFFFF" strokeWidth="1.9" />
      <circle cx="16.2" cy="7.8" r="1" fill="#FFFFFF" />
    </svg>
  )
}

export const TripadvisorIcon = ({ className = 'w-4 h-4' }: BrandIconProps): ReactElement => {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="12" cy="12" r="12" fill="#00AA6C" />
      <path
        fill="#FFFFFF"
        d="M12 6.8c-2.6 0-5 .8-6.4 2h2.2c.6 0 1.2.2 1.6.5-1.4.4-2.4 1.7-2.4 3.2 0 1.9 1.5 3.4 3.4 3.4 1 0 1.9-.5 2.5-1.2l.8 1.3.8-1.3c.6.7 1.5 1.2 2.5 1.2 1.9 0 3.4-1.5 3.4-3.4 0-1.5-1-2.8-2.4-3.2.4-.3 1-.5 1.6-.5h2.2c-1.4-1.2-3.8-2-6.4-2zm-3.2 7.8c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2zm6.4 0c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2zm-6.4-2.9a.9.9 0 100 1.8.9.9 0 000-1.8zm6.4 0a.9.9 0 100 1.8.9.9 0 000-1.8z"
      />
    </svg>
  )
}

export const GoogleIcon = ({ className = 'w-4 h-4' }: BrandIconProps): ReactElement => {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="#4285F4"
        d="M23.5 12.3c0-.8-.1-1.6-.2-2.3H12v4.5h6.5c-.3 1.5-1.1 2.8-2.4 3.6v3h3.9c2.3-2.1 3.5-5.2 3.5-8.8z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.2 0 6-1.1 8-2.9l-3.9-3c-1.1.7-2.5 1.2-4.1 1.2-3.1 0-5.8-2.1-6.8-5H1.2v3.1C3.2 21.3 7.3 24 12 24z"
      />
      <path
        fill="#FBBC05"
        d="M5.2 14.3c-.2-.7-.4-1.5-.4-2.3s.1-1.6.4-2.3V6.6H1.2C.4 8.2 0 10 0 12s.4 3.8 1.2 5.4l4-3.1z"
      />
      <path
        fill="#EA4335"
        d="M12 4.8c1.8 0 3.3.6 4.6 1.8l3.4-3.4C18 1.2 15.2 0 12 0 7.3 0 3.2 2.7 1.2 6.6l4 3.1c1-2.9 3.7-4.9 6.8-4.9z"
      />
    </svg>
  )
}

export const OtaBrandIcon = ({
  name,
  className = 'w-4 h-4',
}: {
  name: string
  className?: string
}): ReactElement => {
  switch (name) {
    case 'Booking.com':
      return (
        <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
          <rect width="24" height="24" rx="5" fill="#003580" />
          <text
            x="5.5"
            y="17.5"
            fill="#FFFFFF"
            fontSize="14.5"
            fontWeight="800"
            fontFamily="system-ui, -apple-system, sans-serif"
          >
            B
          </text>
          <circle cx="18.2" cy="16.2" r="2.1" fill="#009FE3" />
        </svg>
      )
    case 'Agoda':
      return (
        <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
          <rect width="24" height="24" rx="5" fill="#F4F6F8" />
          <text
            x="7"
            y="15"
            fill="#222222"
            fontSize="14"
            fontWeight="800"
            fontFamily="system-ui, -apple-system, sans-serif"
          >
            a
          </text>
          <circle cx="4.5" cy="19.5" r="1.7" fill="#E41E26" />
          <circle cx="8.2" cy="19.5" r="1.7" fill="#F39200" />
          <circle cx="12" cy="19.5" r="1.7" fill="#76B82A" />
          <circle cx="15.8" cy="19.5" r="1.7" fill="#009EE3" />
          <circle cx="19.5" cy="19.5" r="1.7" fill="#7F3F98" />
        </svg>
      )
    case 'MakeMyTrip':
      return (
        <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
          <rect width="24" height="24" rx="5" fill="#E73C3E" />
          <text
            x="12"
            y="16"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="11.5"
            fontWeight="800"
            fontStyle="italic"
            fontFamily="system-ui, -apple-system, sans-serif"
          >
            my
          </text>
        </svg>
      )
    case 'Goibibo':
      return (
        <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
          <rect width="24" height="24" rx="5" fill="#EC5B24" />
          <text
            x="12"
            y="16"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="11.5"
            fontWeight="800"
            fontFamily="system-ui, -apple-system, sans-serif"
          >
            go
          </text>
        </svg>
      )
    default:
      return <GoogleIcon className={className} />
  }
}
