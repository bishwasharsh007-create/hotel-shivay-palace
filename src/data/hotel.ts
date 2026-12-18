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

export type LandmarkBank = 'west-bank-muni-ki-reti' | 'east-bank-swarg-ashram'

export interface LandmarkItem {
  name: string
  aliases?: readonly string[]
  distance: string
  time: string
  driveNote?: string
  note?: string
  bank: LandmarkBank
}

export interface TransitHubItem {
  name: string
  distance: string
  time: string
}

export interface MenuDishItem {
  name: string
  description: string
}

export interface RooftopMenuSection {
  id: string
  title: string
  subtitle: string
  items: readonly MenuDishItem[]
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

export interface PackageItineraryDay {
  day: string
  title: string
  summary: string
}

export interface PackageItem {
  slug: string
  title: string
  shortTitle: string
  durationLabel: string
  nights: number
  scootyDays: number
  roomCategory: string
  roomSlug: string
  image: string
  offerPriceInr: number
  offerPriceDisplay: string
  actualValueInr: number
  actualValueDisplay: string
  savingsDisplay: string
  extrasSummary: string
  isPopular?: boolean
  summary: string
  inclusions: readonly string[]
  whatsappHref: string
  detailPath?: string
  dayByDayItinerary?: readonly PackageItineraryDay[]
  whoItFits?: readonly string[]
  faqs?: readonly FaqItem[]
}

export const SITE_URL = 'https://www.hotelshivaypalace.in'

export const OTA_LINKS: readonly NavLinkItem[] = [
  {
    label: 'Booking.com',
    href: 'https://www.booking.com/hotel/in/shivay-palace-rishikesh.html',
  },
  {
    label: 'Agoda',
    href: 'https://www.agoda.com/en-in/hotel-shivay-palace/hotel/rishikesh-in.html',
  },
  {
    label: 'MakeMyTrip',
    href: 'https://www.makemytrip.com/hotels/hotel-details/?hotelId=202604260226284584&city=CTXRI&country=IN',
  },
  {
    label: 'Goibibo',
    href: 'https://www.goibibo.com/hotels/hotel-details/?giHotelId=202604260226284584&cityCode=CTXRI',
  },
] as const

export const LANDMARKS: readonly LandmarkItem[] = [
  {
    name: 'Shri Kailash Ashram',
    aliases: ['Shri Kailas Ashram Brahmavidyapeetha'],
    distance: '51 m',
    time: '1 min walk',
    bank: 'west-bank-muni-ki-reti',
  },
  {
    name: 'Janki Setu Parking',
    distance: '220 m',
    time: '3 min walk',
    bank: 'west-bank-muni-ki-reti',
  },
  {
    name: 'Kailash Gate',
    distance: '290 m',
    time: '5 min walk',
    bank: 'west-bank-muni-ki-reti',
  },
  {
    name: 'Purnanand Ghat & Ashram',
    aliases: ['Poornanand Ashram', 'Purnanand Ghat Ganga Aarti'],
    distance: '350 m',
    time: '4 min walk',
    bank: 'west-bank-muni-ki-reti',
  },
  {
    name: 'Janki Setu',
    aliases: ['Janaki Setu', 'Janki Bridge'],
    distance: '450 m',
    time: '6 min walk',
    bank: 'west-bank-muni-ki-reti',
  },
  {
    name: 'GMVN Ganga Resort',
    distance: '500 m',
    time: '7 min walk',
    bank: 'west-bank-muni-ki-reti',
  },
  {
    name: 'Gurudwara Sri Hemkunt Sahib',
    aliases: ['Hemkund Sahib Gurudwara Rishikesh'],
    distance: '600 m',
    time: '8 min walk',
    driveNote: '650 m · 3 min drive',
    bank: 'west-bank-muni-ki-reti',
  },
  {
    name: 'Ved Niketan Ashram',
    aliases: ['Ved Niketan Dham'],
    distance: '800 m',
    time: '11 min walk',
    bank: 'east-bank-swarg-ashram',
  },
  {
    name: 'Vanprastha Ashram',
    distance: '950 m',
    time: '13 min walk',
    bank: 'east-bank-swarg-ashram',
  },
  {
    name: 'Parmarth Niketan Ashram (Ganga Aarti)',
    distance: '1.1 km',
    time: '16 min walk',
    bank: 'east-bank-swarg-ashram',
  },
  {
    name: 'Beatles Ashram',
    aliases: ['84 Kutia', 'Chaurasi Kutia'],
    distance: '1.2 km',
    time: '17 min walk',
    note: 'Check current entry status before visiting',
    bank: 'east-bank-swarg-ashram',
  },
  {
    name: 'Ram Jhula',
    distance: '1.4 km',
    time: '19 min walk',
    bank: 'east-bank-swarg-ashram',
  },
  {
    name: 'Gita Bhawan',
    distance: '1.5 km',
    time: '20 min walk',
    bank: 'east-bank-swarg-ashram',
  },
] as const

export const TRANSIT_HUBS: readonly TransitHubItem[] = [
  { name: 'Triveni Ghat', distance: '1.8 km', time: '8 min drive' },
  { name: 'Rishikesh Railway Station', distance: '3.5 km', time: '16 min drive' },
  { name: 'Dehradun Airport', distance: '19 km', time: '40 min drive' },
] as const

export const ROOFTOP_MENU_SECTIONS: readonly RooftopMenuSection[] = [
  {
    id: 'breakfast-parathas',
    title: 'Morning Breakfast & Parathas',
    subtitle: 'Served fresh from 7:00 AM with panoramic morning hill views',
    items: [
      {
        name: 'Aloo & Paneer Stuffed Parathas',
        description: 'Griddle-roasted whole-wheat parathas served with fresh curd and homemade pickle.',
      },
      {
        name: 'Classic Poha & Veg Upma',
        description: 'Light, warm morning bowls tempered with curry leaves, peanuts, and lime.',
      },
      {
        name: 'Butter Toast, Jam & Vegetable Sandwich',
        description: 'Crisp toasted bread and grilled garden-vegetable sandwiches for early travelers.',
      },
      {
        name: 'Chole Bhature & Poori Sabzi',
        description: 'Hearty North Indian breakfast favorites prepared in a 100% pure vegetarian kitchen.',
      },
    ],
  },
  {
    id: 'chai-coffee-coolers',
    title: 'Masala Chai, Coffee & Coolers',
    subtitle: 'Warm brews and refreshing drinks for sunrise journaling and sunset skies',
    items: [
      {
        name: 'Rishikesh Ginger Masala Chai',
        description: 'Freshly crushed ginger, cardamom, and Assam tea simmered to order.',
      },
      {
        name: 'Hot Brewed Coffee & Cold Coffee',
        description: 'Creamy café-style hot coffee or chilled blended iced coffee.',
      },
      {
        name: 'Fresh Lime Soda & Mint Cooler',
        description: 'Cooling citrus refreshers after walks across Janki Setu and Swarg Ashram.',
      },
      {
        name: 'Sweet & Salted Lassi',
        description: 'Thick churned yogurt lassi served chilled on warm Rishikesh afternoons.',
      },
    ],
  },
  {
    id: 'sunset-snacks-tandoor',
    title: 'Sunset Cafe Snacks & Tandoor',
    subtitle: 'Evening comfort plates overlooking the illuminated Janki Setu bridge',
    items: [
      {
        name: 'Paneer Tikka & Veg Seekh Skewers',
        description: 'Char-grilled cottage cheese and spiced vegetable bites served with mint chutney.',
      },
      {
        name: 'Crispy Vegetable Pakoras & Fries',
        description: 'Golden tea-time fritters and seasoned fries ideal for group rooftop evenings.',
      },
      {
        name: 'Veg Hakka Noodles & Chilli Paneer',
        description: 'Wok-tossed Indo-Chinese vegetarian favorites cooked fresh on high flame.',
      },
      {
        name: 'Wood-Fired Style Veg Pizza & Creamy Pasta',
        description: 'Stone-baked vegetarian toppings and penne in tomato-basil or white sauce.',
      },
    ],
  },
  {
    id: 'satvik-veg-meals',
    title: 'North Indian & Satvik Veg Meals',
    subtitle: 'Wholesome, comforting pure-vegetarian dinners served until 11:00 PM last order',
    items: [
      {
        name: 'Yellow Dal Tadka & Jeera Rice',
        description: 'Slow-simmered lentils finished with cumin tempering and aromatic basmati rice.',
      },
      {
        name: 'Kadhai Paneer & Shahi Paneer',
        description: 'Cottage cheese simmered in spiced bell-pepper gravy or rich cashew-tomato sauce.',
      },
      {
        name: 'Seasonal Mix Veg & Aloo Jeera',
        description: 'Fresh local vegetables cooked lightly with everyday Indian spices.',
      },
      {
        name: 'Deluxe Pure Veg Thali & Tandoori Roti',
        description: 'Balanced homestyle platter with dal, paneer, seasonal sabzi, rice, salad, and warm rotis.',
      },
    ],
  },
] as const

export const HOME_FAQS: readonly FaqItem[] = [
  {
    question: 'How far is Hotel Shivay Palace from Janki Setu and Janki Setu Parking?',
    answer:
      'Hotel Shivay Palace is located behind Shri Kailash Ashram (51 m) in Muni Ki Reti, just a 3-minute walk (220 m) from Janki Setu Parking and a 6-minute walk (450 m) from the Janki Setu bridge. Cars reach our hotel entrance easily without crossing pedestrian-only zones.',
  },
  {
    question: 'Can guests walk to Parmarth Niketan Ganga Aarti, Gita Bhawan, and Ram Jhula?',
    answer:
      'Yes. Cross Janki Setu on foot directly onto the peaceful Swarg Ashram bank to reach Ved Niketan Ashram (800 m), Vanprastha Ashram (950 m), Parmarth Niketan Ganga Aarti (1.1 km, 16-minute walk), Ram Jhula (1.4 km), and Gita Bhawan (1.5 km) without traffic delays.',
  },
  {
    question: 'How close is the hotel to Gurudwara Sri Hemkunt Sahib?',
    answer:
      'Gurudwara Sri Hemkunt Sahib (Hemkund Sahib Gurudwara Rishikesh) is on the same car-accessible Muni Ki Reti bank—about 600 m (8-minute walk) or 650 m (3-minute drive) from Hotel Shivay Palace, making our family rooms ideal for yatris and early-morning darshan.',
  },
  {
    question: 'How do I reach Beatles Ashram (84 Kutia), Vanprastha, and Ved Niketan Ashram?',
    answer:
      'From the hotel, walk across Janki Setu (450 m) to the Swarg Ashram side. Ved Niketan Ashram is 800 m (11-minute walk), Vanprastha Ashram is 950 m (13-minute walk), and Beatles Ashram (84 Kutia / Chaurasi Kutia) is 1.2 km (17-minute walk; check current entry status before visiting).',
  },
  {
    question: 'Is the Rooftop Cafe 100% Pure Vegetarian and open to non-resident guests?',
    answer:
      'Yes. Hotel Shivay Palace Rooftop Cafe is 100% Pure Vegetarian and welcomes both staying guests and walk-in diners daily from 7:00 AM to 11:00 PM (last order). Over 50 veg dishes are available for breakfast, sunset chai, and dinner.',
  },
] as const

export const JANKI_SETU_FAQS: readonly FaqItem[] = [
  {
    question: 'How far is Hotel Shivay Palace from Janki Setu and Janki Setu Parking?',
    answer:
      'Hotel Shivay Palace is behind Shri Kailash Ashram (51 m) in Muni Ki Reti, a 3-minute walk (220 m) from Janki Setu Parking and a 6-minute walk (450 m) from Janki Setu. Guests arrive by car without hauling luggage over pedestrian bridges.',
  },
  {
    question: 'Can cars cross Janki Setu to reach Parmarth Niketan or Swarg Ashram?',
    answer:
      'No. Janki Setu is a pedestrian and two-wheeler suspension bridge across the Ganga. Staying on the car-accessible Muni Ki Reti bank behind Shri Kailash Ashram lets families park near Janki Setu Parking (220 m) and walk comfortably across to Swarg Ashram without vehicle restrictions.',
  },
  {
    question: 'How long does it take to walk to Parmarth Niketan, Gita Bhawan, and Ram Jhula?',
    answer:
      'Once you cross Janki Setu on foot (450 m from our door), Parmarth Niketan Ashram is 1.1 km (16-minute walk), Ram Jhula is 1.4 km (19-minute walk), and Gita Bhawan is 1.5 km (20-minute walk) along the riverside pedestrian path in Swarg Ashram.',
  },
  {
    question: 'How do guests walk to Ved Niketan, Vanprastha Ashram, and Beatles Ashram (84 Kutia)?',
    answer:
      'Cross Janki Setu from Muni Ki Reti onto the Swarg Ashram walkway. Ved Niketan Ashram (Ved Niketan Dham) is 800 m (11-minute walk), Vanprastha Ashram is 950 m (13-minute walk), and Beatles Ashram (84 Kutia / Chaurasi Kutia) is 1.2 km (17-minute walk; check current entry status before visiting).',
  },
  {
    question: 'Which ashrams and ghats sit on the same Muni Ki Reti side as the hotel?',
    answer:
      'On the car-accessible Muni Ki Reti bank, Shri Kailash Ashram is 51 m (1-minute walk), Janki Setu Parking is 220 m, Kailash Gate is 290 m (5-minute walk), Purnanand Ghat and Ashram is 350 m (4-minute walk), and GMVN Ganga Resort is 500 m (7-minute walk).',
  },
  {
    question: 'What are the room tariffs, check-in timings, and dining options at the hotel?',
    answer:
      'Our four AC room categories start from ₹2,399 to ₹4,499 per night (indicative), with check-in at 1:00 PM and check-out at 11:00 AM. Guests enjoy 24-hour reception, free cancellation up to 72 hours prior, and our 100% Pure Veg Rooftop Cafe open 7:00 AM to 11:00 PM.',
  },
] as const

export const HEMKUND_SAHIB_FAQS: readonly FaqItem[] = [
  {
    question: 'How far is Hotel Shivay Palace from Gurudwara Sri Hemkunt Sahib in Rishikesh?',
    answer:
      'Hotel Shivay Palace is 600 m (about an 8-minute walk) or 650 m (3-minute drive via NH-7) from Gurudwara Sri Hemkunt Sahib in Muni Ki Reti. Both properties sit on the same car-accessible west bank, making early darshan and highway departures straightforward.',
  },
  {
    question: 'Is the hotel suitable for early-morning Hemkund Sahib or Char Dham departures and luggage storage?',
    answer:
      'Yes. Our 24-hour reception supports late arrivals and pre-dawn yatra departures, and complimentary luggage storage lets families leave extra bags safely while visiting the Gurudwara or completing onward registration. Guest parking and Janki Setu Parking (220 m) simplify vehicle staging.',
  },
  {
    question: 'Is 100% pure vegetarian food available early in the morning for yatris?',
    answer:
      'Yes. Hotel Shivay Palace runs a 100% Pure Veg Rooftop Cafe and in-house kitchen opening daily at 7:00 AM for freshly prepared North Indian parathas, poha, masala chai, and Satvik vegetarian meals, with last dinner orders taken until 11:00 PM.',
  },
  {
    question: 'Which room categories work best for families of 3 or Hemkund Sahib yatra groups?',
    answer:
      'Deluxe Rooms (₹2,999/night) and Premium Rooms (₹3,799/night) accommodate 2 to 3 guests with king-size beds, AC, Wi-Fi, and 24/7 hot water for elders and families. Standard Rooms (₹2,399/night) offer clean budget stopovers, and multi-room group bookings are arranged directly on WhatsApp.',
  },
  {
    question: 'How far is Hotel Shivay Palace from Rishikesh Railway Station and Dehradun Airport?',
    answer:
      'Rishikesh Railway Station is 3.5 km (about a 16-minute drive) and Dehradun Airport (Jolly Grant) is 19 km (about a 40-minute drive) from Hotel Shivay Palace in Muni Ki Reti. Triveni Ghat is 1.8 km (8-minute drive) away on the same river bank.',
  },
] as const

export const TRAVEL_GUIDE_FAQS: readonly FaqItem[] = [
  {
    question: 'Can cars cross Janki Setu to reach Parmarth Niketan or Swarg Ashram?',
    answer:
      'No. Janki Setu is restricted to pedestrians and two-wheelers across the Ganga. Four-wheelers park on the car-accessible Muni Ki Reti bank—such as at Janki Setu Parking (220 m from Hotel Shivay Palace)—and visitors walk straight over the bridge into Swarg Ashram.',
  },
  {
    question: 'What time does evening Ganga Aarti happen at Parmarth Niketan and Purnanand Ghat?',
    answer:
      'Evening Ganga Aarti is held daily around sunset, typically between 5:30 PM and 6:30 PM depending on the season. Arriving 30 to 45 minutes early helps secure riverside steps. Purnanand Ghat is a 4-minute walk (350 m) on Muni Ki Reti, while Parmarth Niketan is 1.1 km across Janki Setu.',
  },
  {
    question: 'Is Beatles Ashram (84 Kutia) open and how long does it take to walk there?',
    answer:
      'Beatles Ashram (84 Kutia / Chaurasi Kutia) lies inside Rajaji Tiger Reserve forest boundaries on the Swarg Ashram bank, 1.2 km (about a 17-minute walk) from Hotel Shivay Palace via Janki Setu. Because forest department access policies vary periodically, check current entry status before visiting.',
  },
  {
    question: 'Should I stay in Muni Ki Reti near Janki Setu or in Tapovan?',
    answer:
      'Choose Muni Ki Reti near Janki Setu if you want car-accessible arrival without steep highway bottlenecks plus flat walking access to Parmarth Niketan, Gita Bhawan, Ram Jhula, and Gurudwara Sri Hemkunt Sahib. Tapovan suits travelers prioritizing Laxman Jhula cafes or adventure-rafting pickup zones further up NH-7.',
  },
  {
    question: 'Where can travelers eat 100% pure vegetarian food near Janki Setu after Ganga Aarti?',
    answer:
      'Hotel Shivay Palace operates a 100% Pure Veg Rooftop Cafe behind Shri Kailash Ashram (220 m from Janki Setu Parking). Walk-in guests and hotel residents can enjoy breakfast from 7:00 AM, evening masala chai, and North Indian Satvik dinners until 11:00 PM last order.',
  },
] as const

export const STAY_PACKAGES: readonly PackageItem[] = [
  {
    slug: 'couple-2n-3d',
    title: 'Special Couple Package',
    shortTitle: '2N / 3D Special Couple Package',
    durationLabel: '3 Days / 2 Nights',
    nights: 2,
    scootyDays: 2,
    roomCategory: 'Deluxe Room',
    roomSlug: 'deluxe-room',
    image: '/images/05-room-deluxe.jpg',
    offerPriceInr: 8499,
    offerPriceDisplay: '8,499',
    actualValueInr: 10500,
    actualValueDisplay: '10,500',
    savingsDisplay: '2,001',
    extrasSummary: 'Welcome drinks · Wi-Fi',
    summary:
      'Compact 2-night Rishikesh getaway pairing an AC Deluxe Room with Pure Veg breakfast & dinner plus 2 days of scooty access.',
    inclusions: [
      '2 Nights Stay in AC Deluxe Room',
      '2 Times Daily 100% Pure Veg Meals (Breakfast & Dinner)',
      '2 Days Rented Scooty for local travel',
      'Welcome Drinks on arrival',
      'High-Speed Wi-Fi & 24/7 Hot Water',
      'Dedicated In-Room Service',
    ],
    whatsappHref:
      'https://wa.me/918006617733?text=Hi%2C%20I%20want%20to%20book%20the%20Special%20Couple%20Package%20(3%20Days%20%2F%202%20Nights%20-%20%E2%82%B98%2C499%2FCouple)%20at%20Hotel%20Shivay%20Palace.%20Preferred%20Check-in%20Date%3A%20',
    detailPath: '/packages/3-days-2-nights-rishikesh-couple-package',
    whoItFits: [
      'Friday-to-Sunday weekend couples seeking a zero-hassle 2-night Rishikesh escape',
      'First-time visitors wanting AC Deluxe comfort, Pure Veg meals & included 2-day scooty',
      'Driving couples parking easily near Janki Setu Parking (220 m) on the Muni Ki Reti bank',
    ],
    dayByDayItinerary: [
      {
        day: 'Day 1',
        title: 'Muni Ki Reti Arrival, Ganga Aarti & Rooftop Dinner',
        summary:
          'Arrive on the car-accessible Muni Ki Reti bank behind Shri Kailash Ashram (1:00 PM check-in) with welcome drinks. Walk across Janki Setu (450 m) for Parmarth Niketan Ganga Aarti (1.1 km) or visit Purnanand Ghat (350 m) before returning for a 100% Pure Veg dinner at our Rooftop Cafe.',
      },
      {
        day: 'Day 2',
        title: 'Waterfall Scooty Ride, Cafes & Swarg Ashram Walk',
        summary:
          'Start with Pure Veg breakfast from 7:00 AM, then pick up your included scooty for rides toward Neer Garh or Patna Waterfall. Spend the afternoon exploring riverside cafes, Ram Jhula (1.4 km), and Swarg Ashram (check current entry status before visiting Beatles Ashram / 84 Kutia), ending with sunset tea and dinner at the Rooftop Cafe.',
      },
      {
        day: 'Day 3',
        title: 'Riverside Morning Stroll & Departure',
        summary:
          'Enjoy an unhurried morning walk near Janki Setu and Purnanand Ghat before a fresh Pure Veg breakfast at the Rooftop Cafe and smooth check-out by 11:00 AM (complimentary luggage storage available at our 24-hour desk).',
      },
    ],
    faqs: [
      {
        question: 'What is included in the ₹8,499 3 Days / 2 Nights Rishikesh couple package?',
        answer:
          'The ₹8,499/couple weekend package covers 2 nights in an AC Deluxe Room, two daily 100% Pure Veg meals (breakfast and dinner), 2 days of rented scooty access, welcome drinks on arrival, high-speed Wi-Fi, and 24/7 hot water (GST extra as applicable).',
      },
      {
        question: 'Can we customize this 2N/3D package with a room upgrade or extra night?',
        answer:
          'Yes. Use the interactive Package Customizer below to upgrade to a Premium or Premium with Window room, add 1–2 extra nights, switch scooty to private cab sightseeing, or request Jain/no-onion-garlic meals and room decor before confirming on WhatsApp.',
      },
      {
        question: 'What are the scooty fuel rules and ID requirements for this weekend stay?',
        answer:
          'Scooty fuel is excluded and paid directly based on riding distance. A valid two-wheeler driving licence and original government photo ID are mandatory at scooty handover, and both adult guests require valid original IDs at 1:00 PM check-in.',
      },
      {
        question: 'How far is the hotel from Janki Setu Parking and evening Ganga Aarti?',
        answer:
          'Hotel Shivay Palace sits behind Shri Kailash Ashram (51 m) in Muni Ki Reti—just 220 m (3-minute walk) from Janki Setu Parking, 350 m from Purnanand Ghat, and 450 m from Janki Setu for walking to Parmarth Niketan (1.1 km).',
      },
    ],
  },
  {
    slug: 'couple-3n-4d',
    title: 'Bestselling Couple Package',
    shortTitle: '3N / 4D Bestselling Couple Package',
    durationLabel: '4 Days / 3 Nights',
    nights: 3,
    scootyDays: 3,
    roomCategory: 'Deluxe Room',
    roomSlug: 'deluxe-room',
    image: '/images/05-room-deluxe.jpg',
    offerPriceInr: 12499,
    offerPriceDisplay: '12,499',
    actualValueInr: 15500,
    actualValueDisplay: '15,500',
    savingsDisplay: '3,001',
    extrasSummary: 'Complimentary Evening Tea & Snack',
    isPopular: true,
    summary:
      'Most chosen 3-night itinerary with AC Deluxe Room, daily Pure Veg meals, 3 days scooty rental, and evening tea & snacks.',
    inclusions: [
      '3 Nights Stay in AC Deluxe Room',
      '2 Times Daily 100% Pure Veg Meals (Breakfast & Dinner)',
      '3 Days Rented Scooty for local travel',
      'Welcome Drinks & High-Speed Wi-Fi',
      'Complimentary Evening Tea & Snack',
      '24/7 Hot Water & Power Backup',
    ],
    whatsappHref:
      'https://wa.me/918006617733?text=Hi%2C%20I%20want%20to%20book%20the%20Bestselling%20Couple%20Package%20(4%20Days%20%2F%203%20Nights%20-%20%E2%82%B912%2C499%2FCouple)%20at%20Hotel%20Shivay%20Palace.%20Preferred%20Check-in%20Date%3A%20',
    detailPath: '/packages/4-days-3-nights-rishikesh-couple-package',
    whoItFits: [
      'Couples seeking our bestselling 3-night pace across Ganga Aarti, waterfalls, cafes & ashrams',
      'Guests wanting complimentary evening tea & snacks at our 100% Pure Veg Rooftop Cafe',
      'Travelers who want 3 full scooty days plus power backup & 24/7 hot water in Muni Ki Reti',
    ],
    dayByDayItinerary: [
      {
        day: 'Day 1',
        title: 'Muni Ki Reti Arrival & First Ganga Aarti',
        summary:
          'Arrive by car in Muni Ki Reti near Janki Setu Parking (220 m) for 1:00 PM check-in and welcome drinks. Walk 4 minutes to Purnanand Ghat (350 m) or cross Janki Setu (450 m) to Parmarth Niketan (1.1 km) for evening Ganga Aarti, followed by Pure Veg dinner.',
      },
      {
        day: 'Day 2',
        title: 'Waterfall Scooty Ride & Sunset Rooftop Tea',
        summary:
          'Enjoy a fresh Pure Veg breakfast from 7:00 AM, then ride your included scooty to Neer Garh Waterfall and Tapovan cafes. Return before sunset for complimentary evening tea & snack at our 100% Pure Veg Rooftop Cafe and dinner.',
      },
      {
        day: 'Day 3',
        title: 'Swarg Ashram Heritage Walk & Hill Viewpoints',
        summary:
          'Walk across Janki Setu to cover Ved Niketan (800 m), Vanprastha Ashram (950 m), Gita Bhawan (1.5 km), Ram Jhula (1.4 km), and Beatles Ashram / 84 Kutia (1.2 km; check current entry status before visiting). Ride toward Kunjapuri or riverside viewpoints in the afternoon before a farewell rooftop dinner.',
      },
      {
        day: 'Day 4',
        title: 'Kailash Gate Stroll, Breakfast & Check-Out',
        summary:
          'Take an easy morning stroll near Kailash Gate (290 m) and Shri Kailash Ashram (51 m), enjoy breakfast at our Rooftop Cafe, and check out smoothly by 11:00 AM.',
      },
    ],
    faqs: [
      {
        question: 'Why is 4 Days / 3 Nights our bestselling Rishikesh couple package?',
        answer:
          'Three nights let couples balance both banks without rushing: one evening for Parmarth Niketan or Purnanand Ghat Ganga Aarti, a full day of waterfall and Tapovan cafe scooty rides, a dedicated Swarg Ashram walking day, plus relaxed rooftop sunsets—all for ₹12,499/couple (saving ₹3,001).',
      },
      {
        question: 'When are complimentary evening tea and snacks served in this package?',
        answer:
          'Complimentary evening tea and snacks are served during sunset hours at our 100% Pure Veg Rooftop Cafe, letting you relax overlooking the Rishikesh hills and illuminated Janki Setu bridge between daytime sightseeing and dinner (Rooftop Cafe remains open until 11:00 PM last order).',
      },
      {
        question: 'Can we upgrade from Deluxe Room to Premium or Premium with Window?',
        answer:
          'Yes. Use the interactive Package Customizer below to select Upgrade to Premium Room or Upgrade to Premium with Window, then click Get Custom Quote on WhatsApp. Our front desk will confirm room availability and the revised couple tariff before finalizing your dates.',
      },
      {
        question: 'Can we customize scooty days or add river rafting and honeymoon room decor?',
        answer:
          'Yes. Every couple package can be tailored with private cab sightseeing instead of a scooty, extra nights, Jain/no-onion-garlic pure veg meals, anniversary or honeymoon room decor, and local river rafting assistance through the Package Customizer before confirming directly on WhatsApp.',
      },
    ],
  },
  {
    slug: 'couple-4n-5d',
    title: 'Premium Couple Vacation Package',
    shortTitle: '4N / 5D Premium Couple Vacation',
    durationLabel: '5 Days / 4 Nights',
    nights: 4,
    scootyDays: 4,
    roomCategory: 'Premium Room',
    roomSlug: 'premium-room',
    image: '/images/06-room-premium.jpg',
    offerPriceInr: 16499,
    offerPriceDisplay: '16,499',
    actualValueInr: 20500,
    actualValueDisplay: '20,500',
    savingsDisplay: '4,001',
    extrasSummary: 'Free Late Check-Out (subject to availability) & Evening Tea',
    summary:
      'Extended 4-night Rishikesh retreat in an AC Premium Room with 4 days scooty rental, Pure Veg meals, evening tea, and flexible check-out.',
    inclusions: [
      '4 Nights Stay in AC Premium Room',
      '2 Times Daily 100% Pure Veg Meals (Breakfast & Dinner)',
      '4 Days Rented Scooty for local travel',
      'Welcome Drinks on arrival & Evening Tea & Snack',
      'Free Late Check-Out (subject to availability)',
      'High-Speed Wi-Fi & 24/7 Hot Water',
    ],
    whatsappHref:
      'https://wa.me/918006617733?text=Hi%2C%20I%20want%20to%20book%20the%20Premium%20Couple%20Vacation%20Package%20(5%20Days%20%2F%204%20Nights%20-%20%E2%82%B916%2C499%2FCouple)%20at%20Hotel%20Shivay%20Palace.%20Preferred%20Check-in%20Date%3A%20',
    detailPath: '/packages/5-days-4-nights-rishikesh-couple-package',
    whoItFits: [
      'Honeymooners and anniversary couples wanting larger Premium Room comfort & Free Late Check-Out',
      'Slow-travel couples seeking 4 nights to explore waterfalls, yoga ashrams & cafes without rushing',
      'Guests upgrading to 42" Smart TV, mini refrigerator, seating area & 4 full scooty days',
    ],
    dayByDayItinerary: [
      {
        day: 'Day 1',
        title: 'Muni Ki Reti Arrival, Premium Room & Sunset Aarti',
        summary:
          'Check in at 1:00 PM with welcome drinks and settle into your spacious Premium Room (42" Smart TV, mini refrigerator & seating area). Walk 4 minutes to Purnanand Ghat (350 m) for quiet evening Ganga Aarti, then dine at our 100% Pure Veg Rooftop Cafe.',
      },
      {
        day: 'Day 2',
        title: 'Full Swarg Ashram Heritage & Riverside Walk',
        summary:
          'Enjoy a fresh Pure Veg breakfast from 7:00 AM before crossing Janki Setu (450 m) to visit Ved Niketan (800 m), Vanprastha Ashram (950 m), Parmarth Niketan (1.1 km), Gita Bhawan (1.5 km), and Ram Jhula (1.4 km), ending with sunset dinner on the rooftop.',
      },
      {
        day: 'Day 3',
        title: 'Waterfall Scooty Ride, Cafes & Parmarth Ganga Aarti',
        summary:
          'Ride your included scooty to Neer Garh or Patna Waterfall and spend a relaxed afternoon cafe hopping. Return via Janki Setu Parking (220 m) or stay across for grand evening Ganga Aarti at Parmarth Niketan before a 100% Pure Veg dinner.',
      },
      {
        day: 'Day 4',
        title: 'Kunjapuri Sunrise, Beatles Ashram & Farewell Dinner',
        summary:
          'Take an early sunrise scooty ride toward Kunjapuri Temple or riverside Ganga beach viewpoints (or request rafting/yoga assistance from reception), stop by Beatles Ashram / 84 Kutia (1.2 km; check current entry status), and unwind with a farewell Pure Veg rooftop dinner.',
      },
      {
        day: 'Day 5',
        title: 'Slow Morning Breakfast & Free Late Check-Out',
        summary:
          'Savor an unhurried morning masala chai and Pure Veg breakfast at the Rooftop Cafe, pack at ease, and enjoy Free Late Check-Out (subject to availability) before onward travel.',
      },
    ],
    faqs: [
      {
        question: 'What extra room features are included in the 4N/5D Premium Room package?',
        answer:
          'Our Premium Room upgrades your 4-night stay from the Deluxe Room with larger modern interiors, a 42-inch Smart TV, mini refrigerator, and dedicated seating area—plus king-size bedding, high-speed Wi-Fi, 24/7 hot water, and daily housekeeping for unhurried slow-travel and honeymoon comfort.',
      },
      {
        question: 'How does Free Late Check-Out work in the 5 Days / 4 Nights package?',
        answer:
          'Standard hotel check-out is 11:00 AM, whereas the Premium Couple Vacation package includes complimentary late check-out subject to room availability on your departure day. Confirm your departure window with our 24-hour reception desk the evening before—and luggage storage remains complimentary anytime.',
      },
      {
        question: 'Can we customize this 5D/4N stay with honeymoon decor or a Premium with Window upgrade?',
        answer:
          'Yes. Use the interactive Package Customizer below to request Honeymoon / Anniversary Room Decor, upgrade to Premium with Window, switch to Jain / no-onion-garlic pure veg meals, or add extra nights before confirming final availability and tariff directly on WhatsApp.',
      },
      {
        question: 'Can we swap scooty days for a private cab or combine both during 5 days?',
        answer:
          'Yes. The base ₹16,499 package includes 4 days of rented scooty access (fuel excluded; valid driving licence required). Through the Package Customizer, you can switch to private cab sightseeing, request a stay-and-meals-only quote, or arrange a private cab day excursion via front desk.',
      },
    ],
  },
] as const

export const PACKAGE_TERMS = {
  taxesNote: 'GST extra as applicable.',
  scootyRule:
    'Fuel is excluded; valid two-wheeler driving licence and original government photo ID required at handover.',
  mealsNote:
    '2 times daily 100% Pure Vegetarian breakfast and dinner served at our in-house kitchen / Rooftop Cafe.',
  seasonalNote:
    'Package rates and late check-out are subject to seasonal and long-weekend availability.',
} as const

export const PACKAGES_FAQS: readonly FaqItem[] = [
  {
    question: 'What is included in the ₹8,499, ₹12,499, and ₹16,499 Rishikesh couple packages?',
    answer:
      'Each Rishikesh couple package at Hotel Shivay Palace includes AC stay (Deluxe Room for 2N/3N or Premium Room for 4N), two daily 100% Pure Veg meals (breakfast and dinner), rented scooty days (2, 3, or 4 days), welcome drinks, high-speed Wi-Fi, and 24/7 hot water.',
  },
  {
    question: 'Is fuel included with the rented scooty, and is a driving licence required?',
    answer:
      'Fuel is excluded and paid by guests based on riding distance. A valid two-wheeler driving licence and original government photo ID are mandatory at scooty handover. Helmet usage and traffic rules apply throughout Rishikesh and surrounding sightseeing roads.',
  },
  {
    question: 'Are the included breakfast and dinner 100% pure vegetarian?',
    answer:
      'Yes. Every package includes two daily meals—breakfast and dinner—prepared fresh in our 100% Pure Vegetarian kitchen and Rooftop Cafe. Guests enjoy North Indian parathas, poha, masala chai, and wholesome Satvik vegetarian dinners with zero non-vegetarian items.',
  },
  {
    question: 'Is Hotel Shivay Palace safe and couple-friendly with valid ID check-in?',
    answer:
      'Yes. Hotel Shivay Palace welcomes couples in private AC rooms with 24-hour reception, 24/7 CCTV security, and daily housekeeping in calm Muni Ki Reti. Both adult guests must present valid original government photo IDs at check-in (1:00 PM) per Uttarakhand norms.',
  },
  {
    question: 'Can we customize dates or request late check-out and extra nights?',
    answer:
      'Yes. Message us on WhatsApp or via the booking enquiry form to adjust dates, add nights, or upgrade rooms. Free late check-out is included in the 5D/4N Premium package (subject to availability), and GST applies extra as applicable.',
  },
] as const

export const hotelData = {
  name: 'Hotel Shivay Palace',
  shortTagline: '3-Star Hotel Near Janki Setu & Parmarth Niketan, Rishikesh',
  description:
    'Car-accessible 3-star boutique hotel in Muni Ki Reti near Janki Setu Parking (220 m) with AC rooms from ₹2,399, a 100% Pure Veg Rooftop Cafe, and easy walking access across Janki Setu to Parmarth Niketan and Swarg Ashram.',
  phoneDisplay: '+91 80066 17733',
  phoneHref: 'tel:+918006617733',
  whatsappBaseUrl: 'https://wa.me/918006617733',
  whatsappHref:
    'https://wa.me/918006617733?text=Hi%2C%20I%20would%20like%20to%20make%20a%20booking%20at%20Hotel%20Shivay%20Palace',
  whatsappCafeHref:
    'https://wa.me/918006617733?text=Hi%2C%20I%20would%20like%20to%20reserve%20a%20table%20or%20request%20today%27s%20menu%20at%20Hotel%20Shivay%20Palace%20Pure%20Veg%20Rooftop%20Cafe',
  whatsappJankiSetuHref:
    'https://wa.me/918006617733?text=Hi%2C%20I%20would%20like%20to%20enquire%20about%20a%20stay%20at%20Hotel%20Shivay%20Palace%20near%20Janki%20Setu%2C%20Rishikesh',
  whatsappYatraGroupHref:
    'https://wa.me/918006617733?text=Hi%2C%20I%20would%20like%20to%20enquire%20for%20a%20family%20or%20group%20Hemkund%20Sahib%20%2F%20yatra%20stay%20near%20Gurudwara%20Sri%20Hemkunt%20Sahib%2C%20Rishikesh',
  email: 'palacehotelshivay@gmail.com',
  emailHref: 'mailto:palacehotelshivay@gmail.com',
  rating: {
    ratingValue: 4.7,
    reviewCount: 102,
    bestRating: 5,
    ratingSource: 'Google',
  },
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
  googleMapsUrl: 'https://www.google.com/maps?cid=16515237498861156702',
  googleMapsEmbedUrl:
    'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3451.209550484328!2d78.3043678!3d30.1168167!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3909176240e3fcb7%3A0xe531e900f4d4795e!2sHotel%20Shivay%20Palace!5e0!3m2!1sen!2sin!4v1797516448093!5m2!1sen!2sin',
  entitySameAs: [
    'https://www.google.com/maps?cid=16515237498861156702',
    ...OTA_LINKS.map((ota) => ota.href),
  ] as const,
  otaLinks: OTA_LINKS,
  social: {
    facebook: 'https://www.facebook.com/people/Hotel-Shivay-Palace/61576410223206/',
    instagram: 'https://www.instagram.com/hotelshivaypalacerishikesh',
    tripadvisor: 'https://www.tripadvisor.in/Profile/hotelshivaypalace',
  },
  navItems: [
    { label: 'Home', href: '/' },
    { label: 'Rooms', href: '/rooms' },
    { label: 'Packages', href: '/packages' },
    { label: 'Rooftop Cafe', href: '/rooftop-cafe' },
    { label: 'Amenities', href: '/#amenities' },
    { label: 'Gallery', href: '/gallery' },
    { label: 'Location', href: '/contact#directions' },
    { label: 'Contact', href: '/contact' },
  ] satisfies readonly NavLinkItem[],
  quickLinks: [
    { label: 'Home', href: '/' },
    { label: 'Rooms', href: '/rooms' },
    { label: 'Couple Packages', href: '/packages' },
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
    name: 'Hotel Shivay Palace Pure Veg Rooftop Cafe',
    isPureVeg: true,
    dayImage: '/images/08-gallery-restaurant.jpg',
    backgroundImage: '/images/10-gallery-rooftop-cafe.jpg',
    opensDisplay: '7:00 AM',
    lastOrderDisplay: '11:00 PM',
    opensSchema: '07:00',
    closesSchema: '23:00',
    menuItemsCount: '50+',
    guestRatingDisplay: '4.7',
    servesCuisine: ['North Indian', 'Himalayan', 'Continental', 'Pure Vegetarian Cafe'] as const,
    cuisineHighlights: [
      {
        title: 'Morning Chai & Breakfast',
        description:
          'Start early from 7:00 AM with ginger masala chai, coffee, and freshly prepared pure-veg breakfast overlooking the Rishikesh hills.',
      },
      {
        title: 'Local Himalayan & Satvik Veg',
        description:
          'Wholesome 100% pure vegetarian regional dishes crafted with fresh local ingredients for families, pilgrims, and yoga travelers.',
      },
      {
        title: 'All-Day Cafe Favorites',
        description:
          'Over 50 pure vegetarian menu items ranging from snacks, sandwiches, pasta, and beverages to comfort meals.',
      },
      {
        title: 'Sunset & Starlit Dining',
        description:
          'Open-air and glass-walled seating overlooking the Himalayan foothills and illuminated Janki Setu bridge until 11:00 PM last order.',
      },
    ],
  },
  rooms: [
    {
      slug: 'standard-room',
      name: 'Standard Room',
      description:
        'Comfortable and affordable, perfect for budget-conscious and solo travelers seeking quality accommodation.',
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
        'Spacious interiors with premium bedding and enhanced amenities for families and small groups.',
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
        'Elegantly designed with modern decor, ideal for couples and longer spiritual or remote-work stays.',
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
        'Our finest accommodation featuring large windows with bright natural light and Rishikesh views.',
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
      alt: 'Pure Veg Rooftop Cafe Daytime Mountain View overlooking Rishikesh hills at Hotel Shivay Palace',
      category: 'Rooftop Cafe',
    },
    {
      src: '/images/07-room-premium-window.jpg',
      alt: 'Premium with Window Room with sunlit mountain view at Hotel Shivay Palace',
      category: 'Room',
    },
    {
      src: '/images/10-gallery-rooftop-cafe.jpg',
      alt: 'Starlit Pure Veg Rooftop Cafe Evening Dining overlooking illuminated Janki Setu bridge',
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
      alt: 'Warm Ambient Pure Veg Rooftop Cafe Interior seating at Hotel Shivay Palace, Rishikesh',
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
      question: 'How close is the hotel to Janki Setu, Janki Setu Parking, and Parmarth Niketan?',
      answer:
        'Hotel Shivay Palace sits behind Shri Kailash Ashram (51 m) in Muni Ki Reti, 220 m (3-minute walk) from Janki Setu Parking and 450 m (6-minute walk) from Janki Setu bridge. Crossing Janki Setu on foot brings you to Parmarth Niketan (1.1 km, 16-minute walk).',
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
      question: 'Is Hotel Shivay Palace Rooftop Cafe 100% pure vegetarian?',
      answer:
        'Yes, our rooftop cafe operates a 100% pure vegetarian kitchen serving North Indian, Himalayan, Satvik, and Continental dishes with zero non-vegetarian items.',
    },
    {
      question: 'What are the opening hours for the Rooftop Cafe?',
      answer:
        'The Pure Veg Rooftop Cafe opens daily at 7:00 AM for morning chai and breakfast, with last orders taken at 11:00 PM.',
    },
    {
      question: 'Can non-resident guests visit after Ganga Aarti at Parmarth Niketan?',
      answer:
        'Yes, walk-in diners exploring Janki Setu, Muni Ki Reti, Parmarth Niketan, and Gita Bhawan are always welcome. You can reserve a table via WhatsApp on +91 80066 17733.',
    },
    {
      question: 'How far is the Rooftop Cafe from Janki Setu Parking and Swarg Ashram?',
      answer:
        'We are a 3-minute walk (220 m) from Janki Setu Parking and a 6-minute walk (450 m) from the Janki Setu bridge, connecting directly to Swarg Ashram, Parmarth Niketan, and Gita Bhawan.',
    },
  ] satisfies readonly FaqItem[],
} as const
