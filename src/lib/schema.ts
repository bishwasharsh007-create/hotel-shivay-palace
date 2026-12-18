import {
  SITE_URL,
  HOME_FAQS,
  ROOFTOP_MENU_SECTIONS,
  STAY_PACKAGES,
  PACKAGES_FAQS,
  hotelData,
  type FaqItem,
  type PackageItem,
} from '@/data/hotel'

interface SchemaGraph {
  '@context': 'https://schema.org'
  '@graph': Array<Record<string, unknown>>
}

export interface BreadcrumbItem {
  name: string
  path: string
}

const toAbsoluteUrl = (path: string): string =>
  path.startsWith('http') ? path : `${SITE_URL}${path}`

const postalAddress = {
  '@type': 'PostalAddress',
  streetAddress: hotelData.address.streetAddress,
  addressLocality: hotelData.address.addressLocality,
  addressRegion: hotelData.address.addressRegion,
  postalCode: hotelData.address.postalCode,
  addressCountry: hotelData.address.addressCountry,
}

const geoCoordinates = {
  '@type': 'GeoCoordinates',
  latitude: hotelData.geo.latitude,
  longitude: hotelData.geo.longitude,
}

const hotelId = `${SITE_URL}/#hotel`
const restaurantId = `${SITE_URL}/#rooftop-cafe`
const websiteId = `${SITE_URL}/#website`

const buildAggregateRating = (): Record<string, unknown> => ({
  '@type': 'AggregateRating',
  ratingValue: hotelData.rating.ratingValue,
  reviewCount: hotelData.rating.reviewCount,
  bestRating: hotelData.rating.bestRating,
})

const buildRoomOffers = (): Array<Record<string, unknown>> =>
  hotelData.rooms.map((room) => ({
    '@type': 'Offer',
    name: room.name,
    url: `${SITE_URL}/contact?room=${room.slug}#booking`,
    priceCurrency: 'INR',
    price: room.priceInr,
    availability: 'https://schema.org/InStock',
    itemOffered: {
      '@type': 'HotelRoom',
      name: room.name,
      description: room.description,
      image: toAbsoluteUrl(room.image),
      bed: room.bedType,
    },
  }))

const buildMenuEntity = (): Record<string, unknown> => ({
  '@type': 'Menu',
  name: `${hotelData.cafe.name} Menu`,
  description:
    '100% Pure Vegetarian rooftop cafe menu featuring morning breakfast, masala chai, sunset snacks, and North Indian & Satvik veg meals.',
  hasMenuSection: ROOFTOP_MENU_SECTIONS.map((section) => ({
    '@type': 'MenuSection',
    name: section.title,
    description: section.subtitle,
    hasMenuItem: section.items.map((dish) => ({
      '@type': 'MenuItem',
      name: dish.name,
      description: dish.description,
      suitableForDiet: 'https://schema.org/VegetarianDiet',
    })),
  })),
})

const buildRestaurantEntity = (url: string): Record<string, unknown> => ({
  '@type': 'Restaurant',
  '@id': restaurantId,
  name: hotelData.cafe.name,
  description:
    '100% Pure Vegetarian signature rooftop cafe at Hotel Shivay Palace offering Himalayan views, illuminated Janki Setu vistas, and fresh veg meals in Muni Ki Reti, Rishikesh.',
  url,
  telephone: hotelData.phoneDisplay,
  email: hotelData.email,
  image: toAbsoluteUrl(hotelData.cafe.backgroundImage),
  hasMap: hotelData.googleMapsUrl,
  servesCuisine: [...hotelData.cafe.servesCuisine],
  address: postalAddress,
  geo: geoCoordinates,
  containedInPlace: {
    '@id': hotelId,
  },
  openingHoursSpecification: [
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: [
        'Monday',
        'Tuesday',
        'Wednesday',
        'Thursday',
        'Friday',
        'Saturday',
        'Sunday',
      ],
      opens: hotelData.cafe.opensSchema,
      closes: hotelData.cafe.closesSchema,
    },
  ],
  hasMenu: buildMenuEntity(),
})

const buildHotelEntity = (url: string): Record<string, unknown> => ({
  '@type': 'Hotel',
  '@id': hotelId,
  name: hotelData.name,
  description: hotelData.description,
  url,
  telephone: hotelData.phoneDisplay,
  email: hotelData.email,
  logo: toAbsoluteUrl(hotelData.logoPath),
  image: toAbsoluteUrl(hotelData.heroImage),
  priceRange: '₹2,399 - ₹4,499',
  checkinTime: '13:00',
  checkoutTime: '11:00',
  starRating: {
    '@type': 'Rating',
    ratingValue: '3',
  },
  aggregateRating: buildAggregateRating(),
  address: postalAddress,
  geo: geoCoordinates,
  hasMap: hotelData.googleMapsUrl,
  containsPlace: {
    '@id': restaurantId,
  },
  amenityFeature: hotelData.amenityNames.map((amenity) => ({
    '@type': 'LocationFeatureSpecification',
    name: amenity,
    value: true,
  })),
  makesOffer: buildRoomOffers(),
  sameAs: [...hotelData.entitySameAs, hotelData.social.facebook, hotelData.social.instagram, hotelData.social.tripadvisor],
})

export const buildBreadcrumbEntity = (
  items: readonly BreadcrumbItem[]
): Record<string, unknown> => ({
  '@type': 'BreadcrumbList',
  itemListElement: items.map((item, index) => ({
    '@type': 'ListItem',
    position: index + 1,
    name: item.name,
    item: item.path === '/' ? SITE_URL : `${SITE_URL}${item.path}`,
  })),
})

export const buildFaqEntity = (
  faqs: readonly FaqItem[]
): Record<string, unknown> => ({
  '@type': 'FAQPage',
  mainEntity: faqs.map((faq) => ({
    '@type': 'Question',
    name: faq.question,
    acceptedAnswer: {
      '@type': 'Answer',
      text: faq.answer,
    },
  })),
})

export const buildHotelSchemaGraph = (): SchemaGraph => ({
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebSite',
      '@id': websiteId,
      name: hotelData.name,
      url: SITE_URL,
      publisher: { '@id': hotelId },
      about: { '@id': hotelId },
    },
    buildHotelEntity(SITE_URL),
    buildRestaurantEntity(`${SITE_URL}/rooftop-cafe`),
    buildFaqEntity(HOME_FAQS),
  ],
})

export const buildRoomsPageSchema = (): SchemaGraph => ({
  '@context': 'https://schema.org',
  '@graph': [
    buildBreadcrumbEntity([
      { name: 'Home', path: '/' },
      { name: 'Rooms', path: '/rooms' },
    ]),
    buildHotelEntity(`${SITE_URL}/rooms`),
    buildFaqEntity(hotelData.roomFaqs),
  ],
})

export const buildCafePageSchema = (): SchemaGraph => ({
  '@context': 'https://schema.org',
  '@graph': [
    buildBreadcrumbEntity([
      { name: 'Home', path: '/' },
      { name: 'Rooftop Cafe', path: '/rooftop-cafe' },
    ]),
    buildRestaurantEntity(`${SITE_URL}/rooftop-cafe`),
    buildFaqEntity(hotelData.cafeFaqs),
  ],
})

export const buildGalleryPageSchema = (): SchemaGraph => ({
  '@context': 'https://schema.org',
  '@graph': [
    buildBreadcrumbEntity([
      { name: 'Home', path: '/' },
      { name: 'Gallery', path: '/gallery' },
    ]),
    {
      '@type': 'ImageGallery',
      name: `${hotelData.name} Photo Gallery`,
      url: `${SITE_URL}/gallery`,
      about: { '@id': hotelId },
      associatedMedia: hotelData.galleryImages.map((img) => ({
        '@type': 'ImageObject',
        contentUrl: toAbsoluteUrl(img.src),
        caption: img.alt,
      })),
    },
  ],
})

export const buildContactPageSchema = (): SchemaGraph => ({
  '@context': 'https://schema.org',
  '@graph': [
    buildBreadcrumbEntity([
      { name: 'Home', path: '/' },
      { name: 'Contact', path: '/contact' },
    ]),
    {
      '@type': 'ContactPage',
      name: `Contact ${hotelData.name}`,
      url: `${SITE_URL}/contact`,
      mainEntity: {
        '@type': 'Hotel',
        '@id': hotelId,
        name: hotelData.name,
        telephone: hotelData.phoneDisplay,
        email: hotelData.email,
        address: postalAddress,
        geo: geoCoordinates,
        hasMap: hotelData.googleMapsUrl,
      },
    },
  ],
})

export const buildLocalStayPageSchema = ({
  title,
  path,
  description,
  breadcrumbName,
  faqs,
}: {
  title: string
  path: string
  description: string
  breadcrumbName: string
  faqs: readonly FaqItem[]
}): SchemaGraph => ({
  '@context': 'https://schema.org',
  '@graph': [
    buildBreadcrumbEntity([
      { name: 'Home', path: '/' },
      { name: breadcrumbName, path },
    ]),
    {
      '@type': 'WebPage',
      '@id': `${SITE_URL}${path}#webpage`,
      name: title,
      description,
      url: `${SITE_URL}${path}`,
      isPartOf: { '@id': websiteId },
      about: { '@id': hotelId },
      mainEntity: { '@id': hotelId },
    },
    buildHotelEntity(`${SITE_URL}${path}`),
    buildFaqEntity(faqs),
  ],
})

export const buildTravelGuidePageSchema = ({
  title,
  path,
  description,
  faqs,
}: {
  title: string
  path: string
  description: string
  faqs: readonly FaqItem[]
}): SchemaGraph => {
  const pageUrl = `${SITE_URL}${path}`
  const webpageId = `${pageUrl}#webpage`

  return {
    '@context': 'https://schema.org',
    '@graph': [
      buildBreadcrumbEntity([
        { name: 'Home', path: '/' },
        { name: 'Rishikesh Travel Guide', path },
      ]),
      {
        '@type': 'WebPage',
        '@id': webpageId,
        name: title,
        description,
        url: pageUrl,
        isPartOf: { '@id': websiteId },
        about: { '@id': hotelId },
      },
      {
        '@type': 'Article',
        '@id': `${pageUrl}#article`,
        headline: title,
        description,
        datePublished: '2026-12-17',
        dateModified: '2026-12-17',
        author: {
          '@type': 'Hotel',
          '@id': hotelId,
          name: hotelData.name,
          url: SITE_URL,
        },
        publisher: {
          '@type': 'Hotel',
          '@id': hotelId,
          name: hotelData.name,
          url: SITE_URL,
        },
        mainEntityOfPage: { '@id': webpageId },
        about: { '@id': hotelId },
      },
      buildFaqEntity(faqs),
    ],
  }
}

export const buildPackagesPageSchema = ({
  title,
  description,
}: {
  title: string
  description: string
}): SchemaGraph => {
  const pageUrl = `${SITE_URL}/packages`

  return {
    '@context': 'https://schema.org',
    '@graph': [
      buildBreadcrumbEntity([
        { name: 'Home', path: '/' },
        { name: 'Packages', path: '/packages' },
      ]),
      {
        '@type': 'WebPage',
        '@id': `${pageUrl}#webpage`,
        name: title,
        description,
        url: pageUrl,
        isPartOf: { '@id': websiteId },
        about: { '@id': hotelId },
      },
      {
        '@type': 'OfferCatalog',
        name: 'Rishikesh Couple Stay Packages',
        url: pageUrl,
        itemListElement: STAY_PACKAGES.map((pkg) => ({
          '@type': 'Offer',
          name: `${pkg.title} (${pkg.durationLabel})`,
          description: pkg.summary,
          url: `${SITE_URL}/contact?package=${pkg.slug}#booking`,
          priceCurrency: 'INR',
          price: pkg.offerPriceInr,
          availability: 'https://schema.org/InStock',
          itemOffered: {
            '@type': 'HotelRoom',
            name: pkg.roomCategory,
            image: toAbsoluteUrl(pkg.image),
          },
          offeredBy: {
            '@type': 'Hotel',
            '@id': hotelId,
            name: hotelData.name,
            url: SITE_URL,
          },
        })),
      },
      buildFaqEntity(PACKAGES_FAQS),
    ],
  }
}

export const buildPackageDetailPageSchema = ({
  pkg,
  title,
  description,
  path,
}: {
  pkg: PackageItem
  title: string
  description: string
  path: string
}): SchemaGraph => {
  const pageUrl = `${SITE_URL}${path}`
  const tripGraph: Array<Record<string, unknown>> = [
    buildBreadcrumbEntity([
      { name: 'Home', path: '/' },
      { name: 'Packages', path: '/packages' },
      { name: pkg.shortTitle, path },
    ]),
    {
      '@type': 'WebPage',
      '@id': `${pageUrl}#webpage`,
      name: title,
      description,
      url: pageUrl,
      isPartOf: { '@id': websiteId },
      about: { '@id': hotelId },
    },
    {
      '@type': 'TouristTrip',
      name: `${pkg.title} (${pkg.durationLabel})`,
      description,
      touristType: 'Couples',
      provider: {
        '@type': 'Hotel',
        '@id': hotelId,
        name: hotelData.name,
        url: SITE_URL,
      },
      ...(pkg.dayByDayItinerary
        ? {
            itinerary: {
              '@type': 'ItemList',
              itemListElement: pkg.dayByDayItinerary.map((item, idx) => ({
                '@type': 'ListItem',
                position: idx + 1,
                name: `${item.day}: ${item.title}`,
                description: item.summary,
              })),
            },
          }
        : {}),
      offers: {
        '@type': 'Offer',
        name: `${pkg.title} (${pkg.durationLabel})`,
        url: pageUrl,
        priceCurrency: 'INR',
        price: pkg.offerPriceInr,
        availability: 'https://schema.org/InStock',
        itemOffered: {
          '@type': 'HotelRoom',
          name: pkg.roomCategory,
          image: toAbsoluteUrl(pkg.image),
        },
        offeredBy: {
          '@type': 'Hotel',
          '@id': hotelId,
          name: hotelData.name,
          url: SITE_URL,
        },
      },
    },
  ]

  if (pkg.faqs && pkg.faqs.length > 0) {
    tripGraph.push(buildFaqEntity(pkg.faqs))
  }

  return {
    '@context': 'https://schema.org',
    '@graph': tripGraph,
  }
}

export const buildPolicyPageSchema = (
  title: string,
  path: string,
  description: string
): SchemaGraph => ({
  '@context': 'https://schema.org',
  '@graph': [
    buildBreadcrumbEntity([
      { name: 'Home', path: '/' },
      { name: title, path },
    ]),
    {
      '@type': 'WebPage',
      name: title,
      description,
      url: `${SITE_URL}${path}`,
      isPartOf: { '@id': websiteId },
      about: { '@id': hotelId },
    },
  ],
})
