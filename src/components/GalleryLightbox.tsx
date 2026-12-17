'use client'

import { useState, useEffect, useCallback, useMemo } from 'react'
import Image from 'next/image'
import type { ReactElement } from 'react'
import { X, ChevronLeft, ChevronRight } from 'lucide-react'
import type { GalleryFilterLabel, GalleryImage } from '@/data/hotel'

export interface GalleryLightboxProps {
  images: readonly GalleryImage[]
  filters?: readonly GalleryFilterLabel[]
  enableFilters?: boolean
  variant?: 'home-bento' | 'grid'
  headerEyebrow?: string
  headerTitle?: string
}

const matchesFilter = (
  image: GalleryImage,
  filter: GalleryFilterLabel
): boolean => {
  if (filter === 'All') return true
  if (filter === 'Rooms') return image.category === 'Room'
  if (filter === 'Rooftop Cafe') {
    return image.category === 'Rooftop Cafe' || image.category === 'Interior'
  }
  return image.category === filter
}

const getBentoColClass = (
  index: number,
  isAll: boolean,
  totalCount: number
): string => {
  if (!isAll) {
    return totalCount === 4 ? 'md:col-span-6 h-72' : 'md:col-span-4 h-64'
  }
  if (index === 0) return 'md:col-span-5 h-72 md:h-80'
  if (index === 1) return 'md:col-span-7 h-72 md:h-80'
  return 'md:col-span-4 h-64'
}

export const GalleryLightbox = ({
  images,
  filters = [],
  enableFilters = false,
  variant = 'grid',
  headerEyebrow,
  headerTitle,
}: GalleryLightboxProps): ReactElement => {
  const [activeFilter, setActiveFilter] = useState<GalleryFilterLabel>('All')
  const [lightboxOpen, setLightboxOpen] = useState(false)
  const [currentIndex, setCurrentIndex] = useState(0)

  const visibleImages = useMemo(() => {
    const filtered = enableFilters
      ? images.filter((image) => matchesFilter(image, activeFilter))
      : images
    if (variant === 'home-bento' && activeFilter === 'All') {
      return filtered.slice(0, 5)
    }
    return filtered
  }, [enableFilters, images, activeFilter, variant])

  const openLightbox = (index: number): void => {
    setCurrentIndex(index)
    setLightboxOpen(true)
  }

  const closeLightbox = useCallback((): void => {
    setLightboxOpen(false)
  }, [])

  const goToPrevious = useCallback((): void => {
    setCurrentIndex((prev) =>
      prev === 0 ? visibleImages.length - 1 : prev - 1
    )
  }, [visibleImages.length])

  const goToNext = useCallback((): void => {
    setCurrentIndex((prev) =>
      prev === visibleImages.length - 1 ? 0 : prev + 1
    )
  }, [visibleImages.length])

  useEffect(() => {
    if (!lightboxOpen) {
      document.body.style.overflow = ''
      return
    }

    document.body.style.overflow = 'hidden'
    const handleKeyDown = (e: KeyboardEvent): void => {
      if (e.key === 'Escape') closeLightbox()
      if (e.key === 'ArrowLeft') goToPrevious()
      if (e.key === 'ArrowRight') goToNext()
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [lightboxOpen, closeLightbox, goToPrevious, goToNext])

  const handleFilterClick = (filter: GalleryFilterLabel): void => {
    setActiveFilter(filter)
    setCurrentIndex(0)
    setLightboxOpen(false)
  }

  const activeImage = visibleImages[currentIndex]

  return (
    <>
      {variant === 'home-bento' ? (
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          {(headerEyebrow || headerTitle) && (
            <div className="flex flex-col gap-2">
              {headerEyebrow && (
                <span className="font-label text-label-md text-pine uppercase tracking-widest">
                  {headerEyebrow}
                </span>
              )}
              {headerTitle && (
                <h2 className="font-headline text-display-md-mobile md:text-display-md text-primary">
                  {headerTitle}
                </h2>
              )}
            </div>
          )}

          {enableFilters && filters.length > 0 && (
            <div
              className="flex flex-wrap items-center gap-2"
              role="group"
              aria-label="Gallery categories"
            >
              {filters.map((filter) => {
                const isSelected = activeFilter === filter
                return (
                  <button
                    key={filter}
                    type="button"
                    onClick={() => handleFilterClick(filter)}
                    aria-pressed={isSelected}
                    className={`px-4 py-2 rounded-full font-label text-label-md transition-colors duration-state-change ${
                      isSelected
                        ? 'bg-primary text-on-primary'
                        : 'bg-surface-elevated border border-outline text-on-surface hover:border-primary'
                    }`}
                  >
                    {filter}
                  </button>
                )
              })}
            </div>
          )}
        </div>
      ) : (
        enableFilters &&
        filters.length > 0 && (
          <div
            className="flex flex-wrap justify-center gap-3 mb-10"
            role="group"
            aria-label="Filter gallery photos by category"
          >
            {filters.map((filter) => {
              const isSelected = activeFilter === filter
              return (
                <button
                  key={filter}
                  type="button"
                  onClick={() => handleFilterClick(filter)}
                  aria-pressed={isSelected}
                  className={`px-5 py-2 rounded-full text-sm font-semibold transition-all duration-200 ${
                    isSelected
                      ? 'bg-primary text-on-primary shadow-md'
                      : 'bg-surface-elevated text-on-surface border border-outline hover:border-primary hover:text-primary'
                  }`}
                >
                  {filter}
                </button>
              )
            })}
          </div>
        )
      )}

      {variant === 'home-bento' ? (
        <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
          {visibleImages.map((image, index) => (
            <button
              key={`${image.src}-${index}`}
              type="button"
              onClick={() => openLightbox(index)}
              className={`rounded-lg overflow-hidden border border-outline relative group text-left cursor-pointer ${getBentoColClass(
                index,
                activeFilter === 'All',
                visibleImages.length
              )}`}
            >
              <Image
                src={image.src}
                alt={image.alt}
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <span className="absolute bottom-3 left-3 px-3 py-1 rounded-full bg-deep-indigo/85 text-on-deep-indigo font-label text-label-sm">
                {image.category}
              </span>
            </button>
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {visibleImages.map((image, index) => {
            const isFeatured =
              activeFilter === 'All' && (index === 0 || index === 4)
            return (
              <button
                key={`${image.src}-${index}`}
                type="button"
                onClick={() => openLightbox(index)}
                className={`relative overflow-hidden rounded-xl cursor-pointer group text-left border border-outline ${
                  isFeatured
                    ? 'md:col-span-2 md:row-span-2 h-64 md:h-full md:min-h-[26rem]'
                    : 'h-48 md:h-52'
                }`}
              >
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  sizes={
                    isFeatured
                      ? '(max-width: 768px) 50vw, 50vw'
                      : '(max-width: 768px) 50vw, 25vw'
                  }
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-deep-indigo/75 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="absolute bottom-4 left-4 text-on-deep-indigo">
                    <p className="font-semibold">{image.category}</p>
                  </div>
                </div>
              </button>
            )
          })}
        </div>
      )}

      {lightboxOpen && activeImage && (
        <div
          className="fixed inset-0 z-50 bg-deep-indigo/90 flex items-center justify-center p-4 md:p-6"
          onClick={closeLightbox}
          role="dialog"
          aria-modal="true"
          aria-labelledby="lightbox-caption"
        >
          <div
            className="bg-surface-elevated border border-outline rounded-xl max-w-4xl w-full overflow-hidden flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-5 py-3.5 border-b border-outline">
              <span id="lightbox-caption" className="font-title text-title-md text-primary pr-4">
                {activeImage.alt}
              </span>
              <button
                type="button"
                onClick={closeLightbox}
                aria-label="Close gallery preview"
                className="w-9 h-9 rounded-full border border-outline flex items-center justify-center text-primary hover:bg-surface-container shrink-0"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            <div className="relative bg-deep-indigo flex items-center justify-center">
              <Image
                src={activeImage.src}
                alt={activeImage.alt}
                width={1280}
                height={853}
                className="w-full max-h-[70vh] object-contain"
              />

              {visibleImages.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={goToPrevious}
                    aria-label="Previous image"
                    className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-deep-indigo/80 text-on-deep-indigo flex items-center justify-center hover:bg-deep-indigo transition-colors"
                  >
                    <ChevronLeft className="w-6 h-6" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={goToNext}
                    aria-label="Next image"
                    className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-deep-indigo/80 text-on-deep-indigo flex items-center justify-center hover:bg-deep-indigo transition-colors"
                  >
                    <ChevronRight className="w-6 h-6" aria-hidden="true" />
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  )
}
