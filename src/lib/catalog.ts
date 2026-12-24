import type {
  BanquetVenue,
  DiningVenue,
  GalleryItem,
  SuiteItem,
} from "./types";

export const PALACE_HERO_IMAGE = "/images/hero-palace.jpg";
export const PALACE_PARALLAX_CORRIDOR = "/images/parallax-courtyard.jpg";
export const PALACE_BANQUET_PARALLAX = "/images/banquet-darbar.jpg";

export const SUITES_CATALOG: SuiteItem[] = [
  {
    id: "nabha-maharaja-suite",
    name: "Nabha Maharaja Royal Suite",
    tagline: "The Crown Residence of Ujjain",
    category: "Signature Palace Suite",
    areaSqFt: "1,450 sq. ft.",
    occupancy: "Up to 3 Guests",
    view: "Grand Reflecting Courtyard & Domes",
    tariffStarting: "₹38,500",
    image: "/images/suite-maharaja.jpg",
    description:
      "Framed by hand-carved Malwa sandstone arches and bespoke teakwood four-poster craftsmanship, the Maharaja Suite offers a private jharokha terrace, royal dining parlour, and dedicated butler service.",
    highlights: [
      "Private Jharokha Twilight Terrace",
      "24×7 Dedicated Palace Butler & Room Service",
      "Soaking Marble Bath with Rose-Attar Amenities",
      "Complimentary Chauffeur Transfer & VIP Darshan Assistance",
    ],
    roomServiceNote:
      "Includes round-the-clock private in-suite thali dining & dawn saffron kahwa service.",
  },
  {
    id: "suryavanshi-pool-villa",
    name: "Suryavanshi Courtyard Pool Villa",
    tagline: "Secluded Royal Sanctuary with Plunge Pool",
    category: "Private Pool Villa",
    areaSqFt: "1,800 sq. ft.",
    occupancy: "Up to 4 Guests",
    view: "Private Walled Courtyard & Plunge Pool",
    tariffStarting: "₹45,000",
    image: "/images/suite-villa.jpg",
    description:
      "Designed for complete regal privacy behind sculpted sandstone walls, featuring a temperature-controlled courtyard plunge pool, hand-embroidered daybed pavilion, and seamless indoor-outdoor living.",
    highlights: [
      "Private Temperature-Controlled Plunge Pool",
      "Canopied Daybed & Al-Fresco Dining Courtyard",
      "24×7 In-Villa Gourmet Dining & Bar Setup",
      "Bespoke Couple Ayurvedic Wellness Ritual",
    ],
    roomServiceNote:
      "Private poolside candlelight dinner curated by our Master Chef upon request.",
  },
  {
    id: "avantika-heritage-pavilion",
    name: "Avantika Heritage Pavilion",
    tagline: "Timeless Grace Overlooking Lotus Waters",
    category: "Heritage Luxury Suite",
    areaSqFt: "820 sq. ft.",
    occupancy: "2 Adults + 1 Child",
    view: "Emerald Pool & Spa Pavilion",
    tariffStarting: "₹22,500",
    image: "/images/courtyard-spa.jpg",
    description:
      "Serene sandstone colonnades lead to an airy sanctuary bathed in golden Ujjain light, pairing artisanal handloom textiles with modern acoustic quietude and direct courtyard pool access.",
    highlights: [
      "Direct Courtyard Pool & Wellness Wing Access",
      "Hand-Knotted Heritage Rugs & Brass Accents",
      "24×7 Express Royal Room Service",
      "Evening Turndown with Ujjain Sandalwood Mist",
    ],
    roomServiceNote:
      "All-day artisanal breakfast & sattvik wellness menu served in-suite.",
  },
  {
    id: "malwa-darbar-deluxe",
    name: "Malwa Darbar Deluxe Chamber",
    tagline: "Refined Palace Comfort with Heritage Soul",
    category: "Palace Chamber",
    areaSqFt: "560 sq. ft.",
    occupancy: "2 Guests",
    view: "Manicured Palace Gardens",
    tariffStarting: "₹14,500",
    image: "/images/hero-palace.jpg",
    description:
      "Crafted for discerning pilgrims and leisure travellers seeking effortless palace elegance, rich sandstone detailing, plush Egyptian cotton bedding, and attentive round-the-clock hospitality.",
    highlights: [
      "Arched French Balcony Overlooking Lawns",
      "24×7 Royal In-Room Dining & Tea Sommelier",
      "Rain Shower & Bespoke Botanical Bath Kit",
      "High-Speed Wi-Fi & Smart Work Desk",
    ],
    roomServiceNote:
      "24-hour multi-cuisine & Malwa specialty room service delivered in 25 minutes.",
  },
];

export const DINING_CATALOG: DiningVenue[] = [
  {
    id: "swarna-mahal",
    name: "Swarna Mahal — Royal Dining Hall",
    subtitle: "Heritage Indian, Malwa Royal & Global Fine Dining",
    cuisine: "Royal Malwa, Nawabi & Artisanal Continental",
    timings: "Breakfast 7:00 AM – 10:30 AM · Lunch 12:30 PM – 3:30 PM · Dinner 7:00 PM – 11:30 PM",
    dressCode: "Smart Resort Elegant",
    image: "/images/dining-royal.jpg",
    description:
      "Set along a candlelit sandstone colonnade beside our reflecting water court, Swarna Mahal celebrates lost royal recipes of Ujjain and Malwa alongside world-class vegetarian, sattvik, and contemporary gourmet fare.",
    signatureDishes: [
      "Avantika Royal Silver Thali",
      "Saffron Dal Bafla & Smoked Ghee Bharta",
      "Slow-Cooked Heritage Saffron Pulao",
      "Artisanal Sattvik Mahakal Prasadam Menu",
    ],
  },
  {
    id: "jharokha-terrace",
    name: "Jharokha Courtyard & Sunset Salon",
    subtitle: "High Tea, Acoustic Folk Evenings & Candlelit Waterfront",
    cuisine: "Imperial High Tea, Tapas & Charcoal Grills",
    timings: "4:30 PM – 11:30 PM Daily",
    dressCode: "Resort Chic",
    image: "/images/parallax-courtyard.jpg",
    description:
      "As dusk settles over the domes of Ujjain and mashals flicker along the arches, savour heritage Darjeeling teas, rose sherbets, and wood-fired delicacies beneath open skies.",
    signatureDishes: [
      "Nabhavilas Royal Sunset High Tea",
      "Kesar Pistachio Kulhad Creations",
      "Charcoal-Grilled Malwa Paneer & Herb Skewers",
      "Signature Botanical Mocktails",
    ],
  },
  {
    id: "royal-room-service",
    name: "24×7 Royal In-Suite Dining (Room Service)",
    subtitle: "Private Balcony Breakfasts & Midnight Palace Cravings",
    cuisine: "All-Day Indian, Comfort Global & Pre-Dawn Darshan Hampers",
    timings: "Open 24 Hours · 365 Days",
    dressCode: "Served in the privacy of your Suite",
    image: "/images/suite-maharaja.jpg",
    description:
      "Whether returning from early-morning Bhasma Aarti or enjoying a quiet midnight feast on your private jharokha terrace, our dedicated culinary brigade serves fresh, silver-plated meals straight to your suite.",
    signatureDishes: [
      "4:00 AM Pre-Darshan Warm Kahwa & Dry-Fruit Box",
      "In-Villa Floating / Courtyard Breakfast",
      "Midnight Heritage Khichdi & Comfort Platters",
      "Custom Jain & Pure Sattvik Preparations",
    ],
  },
];

export const BANQUET_CATALOG: BanquetVenue[] = [
  {
    id: "darbar-e-nabha",
    name: "Darbar-e-Nabha Grand Ballroom",
    subtitle: "Pillarless Heritage Banquet & Crystal Chandelier Hall",
    capacityTheatre: "500 Guests",
    capacityBanquet: "350 Seated / 450 Floating",
    areaSqFt: "7,800 sq. ft. + Pre-Function Courtyard",
    image: "/images/banquet-darbar.jpg",
    description:
      "An extraordinary sandstone-and-marble pillarless banquet hall crowned with Belgian crystal chandeliers, velvet drapery, concert-grade acoustics, and a direct arched veranda for royal processions.",
    idealFor: [
      "Royal Sangeet & Reception Galas",
      "High-Profile Destination Weddings",
      "National Leadership Summits & Awards",
    ],
  },
  {
    id: "swarna-bagh-lawn",
    name: "Swarna Bagh Palace Lawn",
    subtitle: "Open-Air Grand Wedding Courtyard Under Illuminated Domes",
    capacityTheatre: "1,200 Guests",
    capacityBanquet: "850 Seated / 1,200 Reception",
    areaSqFt: "32,000 sq. ft. Manicured Gardens",
    image: "/images/hero-palace.jpg",
    description:
      "Framed directly by the lit sandstone facade and lotus reflecting pool of The Nabhavilas, Swarna Bagh transforms into a breathtaking mandap stage for multi-day destination weddings and regal baraat welcomes.",
    idealFor: [
      "Grand Mandap & Pheras Ceremonies",
      "Royal Baraat & Live Symphony Evenings",
      "Luxury Car Launches & Milestone Galas",
    ],
  },
  {
    id: "mantrana-sabha",
    name: "Mantrana Executive Boardroom & Private Salon",
    subtitle: "Discreet Leadership Retreats & Intimate Family Ceremonies",
    capacityTheatre: "60 Guests",
    capacityBanquet: "40 Boardroom / 55 Cocktails",
    areaSqFt: "1,400 sq. ft.",
    image: "/images/dining-royal.jpg",
    description:
      "Combining heritage carved paneling with discreet 4K conferencing, executive dining service, and complete privacy for CXO offsites, family sagai ceremonies, and VIP hospitality.",
    idealFor: [
      "CXO & Board Retreats",
      "Intimate Roka & Haldi Gatherings",
      "VIP Press & Cultural Briefings",
    ],
  },
];

export const GALLERY_CATALOG: GalleryItem[] = [
  {
    id: "gal-1",
    title: "The Nabhavilas Twilight Facade",
    category: "Palace & Architecture",
    caption: "Illuminated sandstone chhatris reflected across our central marigold water court.",
    image: "/images/hero-palace.jpg",
  },
  {
    id: "gal-2",
    title: "Mashal-Lit Sandstone Colonnades",
    category: "Palace & Architecture",
    caption: "Hand-carved arches glowing gently along the evening promenade.",
    image: "/images/parallax-courtyard.jpg",
  },
  {
    id: "gal-3",
    title: "Nabha Maharaja Royal Suite",
    category: "Suites & Villas",
    caption: "Four-poster teak craftsmanship opening onto private palace balconies.",
    image: "/images/suite-maharaja.jpg",
  },
  {
    id: "gal-4",
    title: "Suryavanshi Plunge Pool Villa",
    category: "Suites & Villas",
    caption: "Walled royal serenity with private heated water court and daybed pavilion.",
    image: "/images/suite-villa.jpg",
  },
  {
    id: "gal-5",
    title: "Swarna Mahal Candlelit Dining",
    category: "Dining & Culinary",
    caption: "Fine heritage dining beside tranquil reflective waters.",
    image: "/images/dining-royal.jpg",
  },
  {
    id: "gal-6",
    title: "Royal Mandap & Darbar Banquet",
    category: "Weddings & Banquets",
    caption: "Bespoke ivory floral mandap beneath the glowing palace facade.",
    image: "/images/banquet-darbar.jpg",
  },
  {
    id: "gal-7",
    title: "Kaya Kalp Courtyard Pool & Spa",
    category: "Pool & Wellness",
    caption: "Morning serenity beside emerald waters and Ayurvedic spa cabanas.",
    image: "/images/courtyard-spa.jpg",
  },
];

export const UJJAIN_DISTANCES = [
  { label: "Shri Mahakaleshwar Jyotirlinga & Corridor", time: "15 mins drive" },
  { label: "Ram Ghat & Shipra River Aarti", time: "18 mins drive" },
  { label: "Ujjain Junction Railway Station", time: "20 mins drive" },
  { label: "Devi Ahilyabai Holkar Airport (Indore)", time: "55 mins expressway" },
];
