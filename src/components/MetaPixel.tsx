'use client'

import { useEffect, useRef } from 'react'
import { usePathname } from 'next/navigation'
import Script from 'next/script'
import type { ReactElement } from 'react'

export interface MetaPixelProps {
  pixelId?: string
}

interface PixelWindow extends Window {
  fbq?: (command: string, eventName: string) => void
}

export const MetaPixel = ({ pixelId }: MetaPixelProps): ReactElement | null => {
  const pathname = usePathname()
  const isFirstLoad = useRef(true)

  const sanitizedId = pixelId?.trim() ?? ''
  const isValidId = /^\d+$/.test(sanitizedId)

  useEffect(() => {
    if (!isValidId) return
    if (isFirstLoad.current) {
      isFirstLoad.current = false
      return
    }
    const win = window as PixelWindow
    if (typeof win.fbq === 'function') {
      win.fbq('track', 'PageView')
    }
  }, [pathname, isValidId])

  if (!isValidId) return null

  return (
    <Script
      id="meta-pixel-init"
      strategy="afterInteractive"
      dangerouslySetInnerHTML={{
        __html: `
          !function(f,b,e,v,n,t,s)
          {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
          n.callMethod.apply(n,arguments):n.queue.push(arguments)};
          if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
          n.queue=[];t=b.createElement(e);t.async=!0;
          t.src=v;s=b.getElementsByTagName(e)[0];
          s.parentNode.insertBefore(t,s)}(window, document,'script',
          'https://connect.facebook.net/en_US/fbevents.js');
          fbq('init', '${sanitizedId}');
          fbq('track', 'PageView');
        `,
      }}
    />
  )
}
