export interface RoomItem {
  slug: string
  name: string
  description: string
  image: string
  features: string[]
  priceInr: number
  priceDisplay: string
  capacity: string
  bedType: string
  tvSpec: string
  view: string
  bestFor: string
}

export interface GalleryImage {
  src: string
  alt: string
  category: 'Room' | 'Rooftop Cafe' | 'Reception' | 'Surroundings' | 'Interior'
}

export type GalleryFilterLabel =
  | 'All'
  | 'Rooms'
  | 'Rooftop Cafe'
  | 'Reception'
  | 'Surroundings'

export interface NearbyPlace {
  name: string
  distance: string
  time: string
  iconKey: 'landmark' | 'waves' | 'mountain' | 'navigation'
}

export interface TestimonialItem {
  name: string
  location: string
  stayType: string
  rating: number
  text: string
  date: string
}

export interface FaqItem {
  question: string
  answer: string
}

export interface NavLinkItem {
  label: string
  href: string
}

export const SITE_URL = 'https://www.hotelshivaypalace.in'

export const hotelData = {
  name: 'Hotel Shivay Palace',
  shortTagline: 'Three-Star Boutique Hotel in Rishikesh',
  description:
    'Experience three-star comfort with our signature rooftop cafe at Hotel Shivay Palace, Rishikesh. Perfect for families, couples, and spiritual seekers.',
  phoneDisplay: '+91 80066 17733',
  phoneHref: 'tel:+918006617733',
  whatsappBaseUrl: 'https://wa.me/918006617733',
  whatsappHref:
    'https://wa.me/918006617733?text=Hi%2C%20I%20would%20like%20to%20make%20a%20booking%20at%20Hotel%20Shivay%20Palace',
  whatsappCafeHref:
    'https://wa.me/918006617733?text=Hi%2C%20I%20would%20like%20to%20reserve%20a%20table%20at%20Hotel%20Shivay%20Palace%20Rooftop%20Cafe%20(Source%3A%20Rooftop%20Cafe%20Page)',
  email: 'palacehotelshivay@gmail.com',
  emailHref: 'mailto:palacehotelshivay@gmail.com',
  address: {
    streetAddress: 'behind Shri Kailash Aashram, near Janki Setu, Muni Ki Reti',
    addressLocality: 'Rishikesh',
    addressRegion: 'Uttarakhand',
    postalCode: '249137',
    addressCountry: 'IN',
    displayLines: [
      'Hotel Shivay Palace, behind Shri Kailash Aashram,',
      'near Janki Setu, Muni Ki Reti, Rishikesh, 249137',
    ],
    full: 'Hotel Shivay Palace, behind Shri Kailash Aashram, near Janki Setu, Muni Ki Reti, Rishikesh, Uttarakhand 249137, India',
  },
  geo: {
    latitude: 30.1168167,
    longitude: 78.3043678,
  },
  googleMapsUrl: 'https://maps.app.goo.gl/ZeNcWrXUKYNx6DXw7',
  googleMapsEmbedUrl:
    'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3451.209550484328!2d78.3043678!3d30.1168167!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3909176240e3fcb7%3A0xe531e900f4d4795e!2sHotel%20Shivay%20Palace!5e0!3m2!1sen!2sin!4v1797516448093!5m2!1sen!2sin',
  social: {
    facebook: 'https://www.facebook.com/people/Hotel-Shivay-Palace/61576410223206/',
    instagram: 'https://www.instagram.com/hotelshivaypalacerishikesh',
    tripadvisor: 'https://www.tripadvisor.in/Profile/hotelshivaypalace',
  },
  navItems: [
    { label: 'Home', href: '/' },
    { label: 'Rooms', href: '/rooms' },
    { label: 'Rooftop Cafe', href: '/rooftop-cafe' },
    { label: 'Amenities', href: '/#amenities' },
    { label: 'Gallery', href: '/gallery' },
    { label: 'Location', href: '/contact#directions' },
    { label: 'Contact', href: '/contact' },
  ] satisfies readonly NavLinkItem[],
  quickLinks: [
    { label: 'Home', href: '/' },
    { label: 'Rooms', href: '/rooms' },
    { label: 'Rooftop Cafe', href: '/rooftop-cafe' },
    { label: 'Amenities', href: '/#amenities' },
    { label: 'Gallery', href: '/gallery' },
    { label: 'Contact', href: '/contact' },
  ] satisfies readonly NavLinkItem[],
  policyLinks: [
    { label: 'Privacy Policy', href: '/privacy-policy' },
    { label: 'Terms & Conditions', href: '/terms-and-conditions' },
    { label: 'Cancellation Policy', href: '/cancellation-policy' },
    { label: 'Refund Policy', href: '/refund-policy' },
  ] satisfies readonly NavLinkItem[],
  policies: {
    checkInTime: '1:00 PM',
    checkOutTime: '11:00 AM',
    freeCancellationHours: 72,
    freeCancellationWindow: '72 hours prior to check-in',
    refundTimeline: '7–10 business days',
    lastUpdated: 'December 2026',
  },
  logoPath: '/images/logo.png',
  heroImage: '/images/hero-rishikesh-panorama.jpg',
  aboutImage: '/images/about-lobby-reception.jpg',
  cafe: {
    name: 'Hotel Shivay Palace Rooftop Cafe',
    dayImage: '/images/08-gallery-restaurant.jpg',
    backgroundImage: '/images/10-gallery-rooftop-cafe.jpg',
    opensDisplay: '7:00 AM',
    lastOrderDisplay: '11:00 PM',
    opensSchema: '07:00',
    closesSchema: '23:00',
    menuItemsCount: '50+',
    guestRatingDisplay: '4.8',
    cuisineHighlights: [
      {
        title: 'Morning Chai & Breakfast',
        description:
          'Start early from 7:00 AM with hot masala chai, coffee, and freshly prepared breakfast overlooking the Rishikesh hills.',
      },
      {
        title: 'Local Himalayan Cuisine',
        description:
          'Wholesome regional dishes crafted with fresh local ingredients for travelers, families, and spiritual seekers.',
      },
      {
        title: 'All-Day & International Favorites',
        description:
          'Over 50 menu items ranging from comfort snacks and beverages to multi-cuisine evening meals.',
      },
      {
        title: 'Sunset & Starlit Dining',
        description:
          'Uninterrupted views of the Himalayas and Ganges valley with soft music and open-air seating until 11:00 PM last order.',
      },
    ],
  },
  rooms: [
    {
      slug: 'standard-room',
      name: 'Standard Room',
      description:
        'Comfortable and affordable, perfect for budget-conscious travelers seeking quality accommodation.',
      image: '/images/04-room-standard.jpg',
      features: [
        'Queen-size bed',
        'Free Wi-Fi',
        'LED TV',
        'Attached bathroom',
        'Daily housekeeping',
      ],
      priceInr: 2399,
      priceDisplay: '2,399',
      capacity: '2 Guests',
      bedType: 'Queen-size bed',
      tvSpec: 'LED TV',
      view: 'Standard interior',
      bestFor: 'Solo & budget travelers',
    },
    {
      slug: 'deluxe-room',
      name: 'Deluxe Room',
      description:
        'Spacious interiors with premium bedding and enhanced amenities for a superior stay experience.',
      image: '/images/05-room-deluxe.jpg',
      features: [
        'King-size bed',
        'Free Wi-Fi',
        '32" LED TV',
        'Hot water 24/7',
        'Room service',
      ],
      priceInr: 2999,
      priceDisplay: '2,999',
      capacity: '2-3 Guests',
      bedType: 'King-size bed',
      tvSpec: '32" LED TV',
      view: 'Standard interior',
      bestFor: 'Families & small groups',
    },
    {
      slug: 'premium-room',
      name: 'Premium Room',
      description:
        'Elegantly designed with modern decor, ideal for couples and business travelers seeking luxury.',
      image: '/images/06-room-premium.jpg',
      features: [
        'King-size bed',
        'High-speed Wi-Fi',
        '42" Smart TV',
        'Mini refrigerator',
        'Seating area',
      ],
      priceInr: 3799,
      priceDisplay: '3,799',
      capacity: '2-3 Guests',
      bedType: 'King-size bed',
      tvSpec: '42" Smart TV',
      view: 'Modern decor suite',
      bestFor: 'Couples & longer stays',
    },
    {
      slug: 'premium-with-window',
      name: 'Premium with Window',
      description:
        'Our finest accommodation featuring large windows with breathtaking views of Rishikesh.',
      image: '/images/07-room-premium-window.jpg',
      features: [
        'King-size bed',
        'Mountain/city view',
        'Premium amenities',
        'Work desk',
        'Tea/coffee maker',
      ],
      priceInr: 4499,
      priceDisplay: '4,499',
      capacity: '2 Guests',
      bedType: 'King-size bed',
      tvSpec: 'Smart LED TV',
      view: 'Mountain & city view',
      bestFor: 'Couples & remote work',
    },
  ] satisfies RoomItem[],
  amenityNames: [
    'Rooftop Cafe',
    'Parking Facility',
    'In-Room Service',
    'Free High-Speed Wi-Fi',
    'Air Conditioning',
    'Hot Water 24/7',
    '24/7 Security',
    '24-Hour Reception',
    'Daily Housekeeping',
    'LED TV',
    'Luggage Storage',
    'Travel Assistance',
  ],
  galleryFilters: [
    'All',
    'Rooms',
    'Rooftop Cafe',
    'Reception',
    'Surroundings',
  ] satisfies readonly GalleryFilterLabel[],
  galleryImages: [
    {
      src: '/images/about-lobby-reception.jpg',
      alt: 'Lobby with Lord Shiva Himalayan mural and 24x7 Reception Desk at Hotel Shivay Palace, Muni Ki Reti',
      category: 'Reception',
    },
    {
      src: '/images/08-gallery-restaurant.jpg',
      alt: 'Rooftop Cafe Daytime Mountain View overlooking Rishikesh hills at Hotel Shivay Palace',
      category: 'Rooftop Cafe',
    },
    {
      src: '/images/07-room-premium-window.jpg',
      alt: 'Premium with Window Room with sunlit mountain view at Hotel Shivay Palace',
      category: 'Room',
    },
    {
      src: '/images/10-gallery-rooftop-cafe.jpg',
      alt: 'Starlit Rooftop Cafe Evening Dining overlooking illuminated Janki Setu bridge',
      category: 'Rooftop Cafe',
    },
    {
      src: '/images/surroundings-misty-janki-setu.jpg',
      alt: 'Misty clouds drifting over Himalayan hills and Janki Setu near Hotel Shivay Palace',
      category: 'Surroundings',
    },
    {
      src: '/images/09-gallery-deluxe-room.jpg',
      alt: 'Deluxe Room Interior at Hotel Shivay Palace near Janki Setu, Rishikesh',
      category: 'Room',
    },
    {
      src: '/images/12-gallery-premium-room.jpg',
      alt: 'Premium Room Interior with King-size bed and seating area at Hotel Shivay Palace',
      category: 'Room',
    },
    {
      src: '/images/13-gallery-cafe-interior.jpg',
      alt: 'Warm Ambient Rooftop Cafe Interior seating at Hotel Shivay Palace, Rishikesh',
      category: 'Rooftop Cafe',
    },
    {
      src: '/images/surroundings-golden-valley.jpg',
      alt: 'Golden sunlight over Rishikesh hills and Janki Setu seen from Hotel Shivay Palace',
      category: 'Surroundings',
    },
    {
      src: '/images/surroundings-monsoon-panorama.jpg',
      alt: 'Panoramic Himalayan mountain valley and Janki Setu view near Hotel Shivay Palace',
      category: 'Surroundings',
    },
    {
      src: '/images/surroundings-sunlit-hills.jpg',
      alt: 'Sunlit green foothills and Ganga valley surrounding Hotel Shivay Palace, Muni Ki Reti',
      category: 'Surroundings',
    },
  ] satisfies GalleryImage[],
  nearbyPlaces: [
    { name: 'Laxman Jhula', distance: '3.6 km', time: '13 min drive', iconKey: 'landmark' },
    { name: 'Ram Jhula', distance: '1.2 km', time: '4 min drive', iconKey: 'landmark' },
    { name: 'Janki Setu', distance: '150 m', time: '2 min walk', iconKey: 'landmark' },
    { name: 'Parmarth Niketan', distance: '500 m', time: '6 min walk', iconKey: 'waves' },
    { name: 'Triveni Ghat', distance: '1.8 km', time: '8 min drive', iconKey: 'waves' },
    { name: 'Beatles Ashram', distance: '1.2 km', time: '15 min drive', iconKey: 'mountain' },
    { name: 'Rishikesh Railway Station', distance: '3.5 km', time: '16 min drive', iconKey: 'navigation' },
    { name: 'Dehradun Airport', distance: '19 km', time: '40 min drive', iconKey: 'navigation' },
  ] satisfies NearbyPlace[],
  testimonials: [
    {
      name: 'Priya Sharma',
      location: 'Delhi',
      stayType: 'Family Vacation',
      rating: 5,
      text: 'What a wonderful experience! The rooms were spotless, and the staff treated us like family. But the real highlight was the rooftop cafe - we spent every evening there watching the sunset. My kids are already asking when we can go back!',
      date: 'March 2026',
    },
    {
      name: 'Rahul & Meera',
      location: 'Mumbai',
      stayType: 'Honeymoon',
      rating: 5,
      text: 'Perfect choice for our honeymoon! The premium room with window view was absolutely romantic. The rooftop cafe dinner under the stars was magical. The staff went above and beyond to make our stay special. Highly recommended for couples!',
      date: 'April 2026',
    },
    {
      name: 'David Thompson',
      location: 'Australia',
      stayType: 'Solo Traveler',
      rating: 5,
      text: 'As a solo traveler exploring Rishikesh for yoga and spirituality, Hotel Shivay Palace was the ideal base. Clean, comfortable, and the location is perfect. The rooftop cafe became my favorite spot for morning chai and evening journaling.',
      date: 'April 2026',
    },
  ] satisfies TestimonialItem[],
  roomFaqs: [
    {
      question: 'What are the check-in and check-out timings at Hotel Shivay Palace?',
      answer:
        'Standard check-in starts at 1:00 PM and check-out is by 11:00 AM. Our 24-hour reception assists with luggage storage if you arrive early or depart later.',
    },
    {
      question: 'How close is the hotel to Janki Setu and Parmarth Niketan?',
      answer:
        'Hotel Shivay Palace is located behind Shri Kailash Aashram in Muni Ki Reti, roughly 150 meters (a 2-minute walk) from Janki Setu and 500 meters (a 6-minute walk) from Parmarth Niketan.',
    },
    {
      question: 'What room types and tariffs are available?',
      answer:
        'We offer four categories: Standard Room (₹2,399/night for 2 guests), Deluxe Room (₹2,999/night for 2-3 guests), Premium Room (₹3,799/night for 2-3 guests), and Premium with Window (₹4,499/night for 2 guests). Prices are indicative and may vary by season.',
    },
    {
      question: 'Are Wi-Fi, air conditioning, and hot water included in all rooms?',
      answer:
        'Yes. All rooms include free Wi-Fi, air conditioning, LED or Smart TV, attached bathrooms with 24/7 hot water, and daily housekeeping.',
    },
    {
      question: 'What is the cancellation policy for room bookings?',
      answer:
        'Guests receive free cancellation up to 72 hours prior to check-in. Eligible refunds are processed within 7–10 business days.',
    },
  ] satisfies readonly FaqItem[],
  cafeFaqs: [
    {
      question: 'What are the opening hours for the Rooftop Cafe?',
      answer:
        'The Rooftop Cafe opens daily at 7:00 AM, with last orders taken at 11:00 PM.',
    },
    {
      question: 'Can non-resident guests visit the Rooftop Cafe?',
      answer:
        'Yes, visitors exploring Janki Setu, Muni Ki Reti, and nearby ashrams are welcome. You can reserve a table directly via WhatsApp on +91 80066 17733.',
    },
    {
      question: 'What kind of food is served at the Rooftop Cafe?',
      answer:
        'The cafe offers over 50 menu items spanning fresh local Himalayan cuisine, morning chai and breakfast, snacks, and international favorites.',
    },
    {
      question: 'Does the Rooftop Cafe offer mountain and Ganga views?',
      answer:
        'Yes, perched atop Hotel Shivay Palace, the rooftop terrace provides panoramic views of the surrounding Himalayan foothills and the Ganges valley.',
    },
  ] satisfies readonly FaqItem[],
} as const
