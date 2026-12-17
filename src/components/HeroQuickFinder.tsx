'use client'

import { useState, useSyncExternalStore } from 'react'
import { useRouter } from 'next/navigation'
import type { ReactElement, FormEvent } from 'react'
import { MessageCircle } from 'lucide-react'

export interface HeroQuickFinderProps {
  rooms: readonly {
    slug: string
    name: string
    priceDisplay: string
  }[]
}

const emptySubscribe = (): (() => void) => () => {}
const getClientToday = (): string => new Date().toISOString().split('T')[0]
const getServerToday = (): string => ''

export const HeroQuickFinder = ({ rooms }: HeroQuickFinderProps): ReactElement => {
  const router = useRouter()
  const minDate = useSyncExternalStore(
    emptySubscribe,
    getClientToday,
    getServerToday
  )

  const [checkIn, setCheckIn] = useState('')
  const [checkOut, setCheckOut] = useState('')
  const [guests, setGuests] = useState('2')
  const [roomSlug, setRoomSlug] = useState(rooms[1]?.slug ?? rooms[0]?.slug ?? '')

  const handleSubmit = (e: FormEvent<HTMLFormElement>): void => {
    e.preventDefault()

    const params = new URLSearchParams()
    if (roomSlug) params.set('room', roomSlug)
    if (checkIn) params.set('checkIn', checkIn)
    if (checkOut) params.set('checkOut', checkOut)
    if (guests) params.set('guests', guests)

    router.push(`/?${params.toString()}#booking`, { scroll: false })
    const bookingEl = document.getElementById('booking')
    if (bookingEl) {
      bookingEl.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <form
      id="quick-stay-finder"
      onSubmit={handleSubmit}
      className="bg-surface-elevated text-on-surface-elevated border border-outline rounded-xl p-4 md:p-5 shadow-lg grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-4 items-end"
    >
      <label className="lg:col-span-2 flex flex-col gap-1.5">
        <span className="font-label text-label-md text-primary">Check-in</span>
        <input
          id="qf-checkin"
          type="date"
          value={checkIn}
          min={minDate || undefined}
          onChange={(e) => setCheckIn(e.target.value)}
          className="w-full rounded-DEFAULT border border-outline bg-surface px-3 py-2.5 text-body-md text-on-surface focus:border-primary focus:ring-1 focus:ring-primary"
        />
      </label>

      <label className="lg:col-span-2 flex flex-col gap-1.5">
        <span className="font-label text-label-md text-primary">Check-out</span>
        <input
          id="qf-checkout"
          type="date"
          value={checkOut}
          min={checkIn || minDate || undefined}
          onChange={(e) => setCheckOut(e.target.value)}
          className="w-full rounded-DEFAULT border border-outline bg-surface px-3 py-2.5 text-body-md text-on-surface focus:border-primary focus:ring-1 focus:ring-primary"
        />
      </label>

      <label className="lg:col-span-2 flex flex-col gap-1.5">
        <span className="font-label text-label-md text-primary">Guests</span>
        <select
          id="qf-guests"
          value={guests}
          onChange={(e) => setGuests(e.target.value)}
          className="w-full rounded-DEFAULT border border-outline bg-surface px-3 py-2.5 text-body-md text-on-surface focus:border-primary focus:ring-1 focus:ring-primary"
        >
          {[1, 2, 3, 4, 5, 6].map((num) => (
            <option key={num} value={String(num)}>
              {num} {num === 1 ? 'Guest' : 'Guests'}
            </option>
          ))}
        </select>
      </label>

      <label className="sm:col-span-2 lg:col-span-3 flex flex-col gap-1.5">
        <span className="font-label text-label-md text-primary">Room Category</span>
        <select
          id="qf-room"
          value={roomSlug}
          onChange={(e) => setRoomSlug(e.target.value)}
          className="w-full rounded-DEFAULT border border-outline bg-surface px-3 py-2.5 text-body-md text-on-surface focus:border-primary focus:ring-1 focus:ring-primary"
        >
          {rooms.map((room) => (
            <option key={room.slug} value={room.slug}>
              {room.name} (₹{room.priceDisplay})
            </option>
          ))}
        </select>
      </label>

      <div className="sm:col-span-2 lg:col-span-3">
        <button
          type="submit"
          className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-full bg-accent text-on-accent hover:bg-accent-hover transition-colors duration-state-change font-label text-label-lg"
        >
          <MessageCircle className="w-4 h-4" aria-hidden="true" />
          <span>Check Availability</span>
        </button>
      </div>
    </form>
  )
}
