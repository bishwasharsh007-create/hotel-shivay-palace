import { SITE_URL, hotelData, type FaqItem } from '@/data/hotel'

interface SchemaGraph {
  '@context': 'https://schema.org'
  '@graph': Array<Record<string, unknown>>
}

export interface BreadcrumbItem {
  name: string
  path: string
}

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

const toAbsoluteUrl = (path: string): string =>
  path.startsWith('http') ? path : `${SITE_URL}${path}`

const hotelId = `${SITE_URL}/#hotel`
const restaurantId = `${SITE_URL}/#rooftop-cafe`
const websiteId = `${SITE_URL}/#website`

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

const buildRestaurantEntity = (url: string): Record<string, unknown> => ({
  '@type': 'Restaurant',
  '@id': restaurantId,
  name: hotelData.cafe.name,
  description:
    'Signature rooftop cafe at Hotel Shivay Palace offering Himalayan views, Ganges valley vistas, and multi-cuisine dining in Rishikesh.',
  url,
  telephone: hotelData.phoneDisplay,
  email: hotelData.email,
  image: toAbsoluteUrl(hotelData.cafe.backgroundImage),
  servesCuisine: ['Indian', 'Himalayan', 'International'],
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

/**
 * Homepage JSON-LD graph. AggregateRating/Review markup is intentionally omitted
 * until verified against live Google Business Profile records.
 */
export const buildHotelSchemaGraph = (): SchemaGraph => ({
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebSite',
      '@id': websiteId,
      name: hotelData.name,
      url: SITE_URL,
    },
    {
      '@type': 'Hotel',
      '@id': hotelId,
      name: hotelData.name,
      description: hotelData.description,
      url: SITE_URL,
      telephone: hotelData.phoneDisplay,
      email: hotelData.email,
      logo: toAbsoluteUrl(hotelData.logoPath),
      image: toAbsoluteUrl(hotelData.heroImage),
      priceRange: '₹2,399 - ₹4,499',
      checkinTime: '13:00:00+05:30',
      checkoutTime: '11:00:00+05:30',
      starRating: {
        '@type': 'Rating',
        ratingValue: '3',
      },
      address: postalAddress,
      geo: geoCoordinates,
      hasMap: hotelData.googleMapsUrl,
      amenityFeature: hotelData.amenityNames.map((amenity) => ({
        '@type': 'LocationFeatureSpecification',
        name: amenity,
        value: true,
      })),
      makesOffer: buildRoomOffers(),
      sameAs: [
        hotelData.social.facebook,
        hotelData.social.instagram,
        hotelData.social.tripadvisor,
      ],
    },
    buildRestaurantEntity(`${SITE_URL}/#cafe`),
  ],
})

export const buildRoomsPageSchema = (): SchemaGraph => ({
  '@context': 'https://schema.org',
  '@graph': [
    buildBreadcrumbEntity([
      { name: 'Home', path: '/' },
      { name: 'Rooms', path: '/rooms' },
    ]),
    {
      '@type': 'Hotel',
      '@id': hotelId,
      name: hotelData.name,
      url: `${SITE_URL}/rooms`,
      telephone: hotelData.phoneDisplay,
      address: postalAddress,
      geo: geoCoordinates,
      checkinTime: '13:00:00+05:30',
      checkoutTime: '11:00:00+05:30',
      makesOffer: buildRoomOffers(),
    },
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
