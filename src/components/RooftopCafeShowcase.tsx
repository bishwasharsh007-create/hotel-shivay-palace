'use client'

import { useState } from 'react'
import Image from 'next/image'
import type { ReactElement } from 'react'

export interface RooftopCafeShowcaseProps {
  dayImage: string
  nightImage: string
}

export const RooftopCafeShowcase = ({
  dayImage,
  nightImage,
}: RooftopCafeShowcaseProps): ReactElement => {
  const [mode, setMode] = useState<'day' | 'night'>('day')

  const isDay = mode === 'day'

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div
          className="inline-flex p-1 rounded-full bg-deep-indigo/70 border border-on-pine/25 self-start"
          role="tablist"
          aria-label="Rooftop cafe view mode"
        >
          <button
            type="button"
            role="tab"
            aria-selected={isDay}
            onClick={() => setMode('day')}
            className={`whitespace-nowrap px-4 py-2 rounded-full font-label text-label-md transition-colors duration-state-change ${
              isDay
                ? 'bg-accent text-on-accent'
                : 'text-on-pine hover:text-accent-light'
            }`}
          >
            Daytime Mountain View
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={!isDay}
            onClick={() => setMode('night')}
            className={`whitespace-nowrap px-4 py-2 rounded-full font-label text-label-md transition-colors duration-state-change ${
              !isDay
                ? 'bg-accent text-on-accent'
                : 'text-on-pine hover:text-accent-light'
            }`}
          >
            Illuminated Evening View
          </button>
        </div>

        <span className="font-body text-body-md text-muted-on-dark">
          {isDay
            ? 'Sunlit glass-walled terrace overlooking Rishikesh hills'
            : 'Starlit dining overlooking the illuminated Janki Setu bridge'}
        </span>
      </div>

      <div className="relative rounded-xl overflow-hidden border border-on-pine/25 h-[280px] sm:h-[360px] lg:h-[400px]">
        <Image
          src={isDay ? dayImage : nightImage}
          alt={
            isDay
              ? 'Glass-walled rooftop cafe during daytime Himalayan mountain view at Hotel Shivay Palace'
              : 'Starlit rooftop cafe overlooking illuminated Janki Setu bridge at night at Hotel Shivay Palace'
          }
          fill
          sizes="(max-width: 1024px) 100vw, 58vw"
          className="object-cover transition-opacity duration-surface-enter"
        />
      </div>
    </div>
  )
}
