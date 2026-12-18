'use client'

import { useState, useEffect } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import type { ReactElement } from 'react'
import { Menu, X, Phone } from 'lucide-react'
import {
  FacebookIcon,
  InstagramIcon,
  OtaBrandIcon,
  TripadvisorIcon,
} from '@/components/SocialIcons'
import { trackEvent } from '@/lib/analytics'
import type { NavLinkItem } from '@/data/hotel'

export interface HeaderShellProps {
  brandName: string
  logoPath: string
  navItems: readonly NavLinkItem[]
  phoneDisplay: string
  phoneHref: string
  social: {
    facebook: string
    instagram: string
    tripadvisor: string
  }
  otaLinks: readonly NavLinkItem[]
}

export const HeaderShell = ({
  brandName,
  logoPath,
  navItems,
  phoneDisplay,
  phoneHref,
  social,
  otaLinks,
}: HeaderShellProps): ReactElement => {
  const pathname = usePathname()
  const [openMenuPath, setOpenMenuPath] = useState<string | null>(null)
  const [isScrolled, setIsScrolled] = useState(false)

  const isMenuOpen = openMenuPath === pathname

  useEffect(() => {
    const handleScroll = (): void => {
      setIsScrolled(window.scrollY > 24)
    }
    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const closeMenu = (): void => {
    setOpenMenuPath(null)
  }

  const toggleMenu = (): void => {
    setOpenMenuPath((prev) => (prev === pathname ? null : pathname))
  }

  const isActiveLink = (href: string): boolean => {
    if (href === '/') return pathname === '/'
    if (href.startsWith('/#') || href.includes('#')) return false
    return pathname === href
  }

  return (
    <>
      {!isMenuOpen && (
        <div className="bg-deep-indigo text-on-deep-indigo border-b border-accent-light/30">
          <div className="max-w-7xl mx-auto px-4 md:px-6 py-2 flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-label text-xs text-accent-light font-semibold uppercase tracking-wider hidden lg:inline mr-1">
                Follow Us
              </span>
              <a
                href={social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Hotel Shivay Palace on Facebook"
                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white text-deep-indigo hover:bg-accent-soft border border-white/80 text-xs sm:text-[13px] font-semibold shadow-sm transition-colors duration-state-change"
              >
                <FacebookIcon className="w-4 h-4 shrink-0" />
                <span className="hidden sm:inline">Facebook</span>
              </a>
              <a
                href={social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Hotel Shivay Palace on Instagram"
                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white text-deep-indigo hover:bg-accent-soft border border-white/80 text-xs sm:text-[13px] font-semibold shadow-sm transition-colors duration-state-change"
              >
                <InstagramIcon className="w-4 h-4 shrink-0" />
                <span className="hidden sm:inline">Instagram</span>
              </a>
              <a
                href={social.tripadvisor}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Hotel Shivay Palace on Tripadvisor"
                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white text-deep-indigo hover:bg-accent-soft border border-white/80 text-xs sm:text-[13px] font-semibold shadow-sm transition-colors duration-state-change"
              >
                <TripadvisorIcon className="w-4 h-4 shrink-0" />
                <span className="hidden sm:inline">Tripadvisor</span>
              </a>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <span className="font-label text-xs text-accent-light font-semibold uppercase tracking-wider hidden xl:inline mr-1">
                Book &amp; Verify On
              </span>
              {otaLinks.map((ota) => (
                <a
                  key={ota.label}
                  href={ota.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Hotel Shivay Palace on ${ota.label}`}
                  className="inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1 rounded-full bg-white text-deep-indigo hover:bg-accent-soft border border-white/80 text-xs sm:text-[13px] font-semibold shadow-sm transition-colors duration-state-change"
                >
                  <OtaBrandIcon name={ota.label} className="w-4 h-4 shrink-0" />
                  <span>{ota.label}</span>
                </a>
              ))}
            </div>
          </div>
        </div>
      )}

      <header
        data-scrolled={isScrolled}
        className={`sticky top-0 z-50 border-b border-outline transition-colors duration-state-change [transform:translateZ(0)] ${
          isMenuOpen || isScrolled ? 'bg-surface shadow-sm' : 'bg-surface/95 backdrop-blur-sm'
        }`}
      >
      <div className="max-w-7xl mx-auto px-5 md:px-6 h-20 flex items-center justify-between gap-4 md:gap-6">
        <Link
          href="/"
          className="flex items-center gap-3 shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-md"
        >
          <div className="w-11 h-11 rounded-full bg-surface-elevated border border-primary/80 overflow-hidden flex items-center justify-center shrink-0">
            <Image
              src={logoPath}
              alt={`${brandName} official emblem`}
              width={44}
              height={44}
              className="w-10 h-10 object-contain"
              priority
            />
          </div>
          <div className="flex flex-col">
            <span className="font-headline text-title-lg text-primary leading-tight">
              {brandName}
            </span>
            <span className="font-label text-label-sm text-muted tracking-wider uppercase">
              Muni Ki Reti · Rishikesh
            </span>
          </div>
        </Link>

        <nav className="hidden lg:flex items-center gap-4 xl:gap-6 whitespace-nowrap" aria-label="Primary navigation">
          {navItems.map((item) => {
            const active = isActiveLink(item.href)
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? 'page' : undefined}
                className={`font-label text-label-lg pb-1 transition-colors duration-state-change ${
                  active
                    ? 'text-primary border-b-2 border-accent'
                    : 'text-muted hover:text-primary'
                }`}
              >
                {item.label}
              </Link>
            )
          })}
        </nav>

        <div className="hidden lg:flex items-center gap-4 shrink-0">
          <a
            href={phoneHref}
            onClick={() => trackEvent('phone_click', { placement: 'header' })}
            className="inline-flex items-center gap-1.5 font-label text-label-lg text-primary hover:text-accent transition-colors duration-state-change tabular-nums"
          >
            <Phone className="w-4 h-4" aria-hidden="true" />
            <span className="hidden xl:inline">{phoneDisplay}</span>
          </a>
          <Link
            href="/#booking"
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-accent text-on-accent hover:bg-accent-hover transition-colors duration-state-change font-label text-label-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            Book Stay
          </Link>
        </div>

        <button
          type="button"
          onClick={toggleMenu}
          className="lg:hidden p-2 rounded-lg text-primary hover:bg-surface-container transition-colors"
          aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={isMenuOpen}
        >
          {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>
      </header>

      <div
        className={`lg:hidden fixed inset-0 top-20 z-50 bg-surface border-t border-outline overflow-y-auto transform transition-transform duration-300 ${
          isMenuOpen ? 'translate-x-0' : 'translate-x-full pointer-events-none'
        }`}
        aria-hidden={!isMenuOpen}
      >
        <nav className="flex flex-col p-6" aria-label="Mobile navigation">
          {navItems.map((item) => {
            const active = isActiveLink(item.href)
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={closeMenu}
                aria-current={active ? 'page' : undefined}
                className={`py-4 font-label text-title-md border-b border-outline transition-colors ${
                  active ? 'text-primary font-semibold' : 'text-on-surface hover:text-accent-hover'
                }`}
              >
                {item.label}
              </Link>
            )
          })}
          <div className="mt-6 space-y-4">
            <a
              href={phoneHref}
              onClick={() => trackEvent('phone_click', { placement: 'header' })}
              className="flex items-center gap-3 py-3 font-label text-title-md text-primary tabular-nums"
            >
              <Phone className="w-5 h-5 text-accent" aria-hidden="true" />
              <span>{phoneDisplay}</span>
            </a>
            <Link
              href="/#booking"
              onClick={closeMenu}
              className="inline-flex items-center justify-center w-full px-6 py-3.5 rounded-full bg-accent text-on-accent hover:bg-accent-hover font-label text-label-lg"
            >
              Book Stay
            </Link>
          </div>
        </nav>
      </div>
    </>
  )
}
