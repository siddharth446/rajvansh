export type CurrencyCode = 'INR' | 'USD' | 'GBP';

export type VenueCategory =
  | 'all'
  | 'beachfront'
  | 'cliffside'
  | 'ballroom'
  | 'convention'
  | 'intimate';

export type PackageCategory = 'all' | 'intimate' | 'destination' | 'grand' | 'prewedding';

export type DietaryTag = 'Pure Veg' | 'Jain' | 'Halal' | 'Vegan' | 'Gluten-Free' | 'Seafood';

export type FloorplanMode = 'banquet' | 'mandap' | 'cocktail' | 'theater';

export interface Venue {
  id: string;
  name: string;
  shortName: string;
  category: Exclude<VenueCategory, 'all'>;
  categoryLabel: string;
  setting: 'Indoor' | 'Outdoor' | 'Semi-Covered';
  wing: string;
  tagline: string;
  description: string;
  areaSqM: number;
  dimensionsM: string;
  ceilingM: string;
  capacities: {
    banquet: number;
    cocktail: number;
    theater: number;
    mandap: number;
  };
  idealFor: string[];
  highlights: string[];
  rainBackup: string;
  soundCurfew: string;
  image?: string;
  imagePosition?: string;
  imageScale?: string;
  plateVariant: 'convention' | 'pool' | 'beach' | 'ballroom' | 'theatre' | 'lawn' | 'courtyard' | 'terrace';
  panoImage: string;
}

export interface WeddingPackage {
  id: string;
  name: string;
  category: Exclude<PackageCategory, 'all'>;
  categoryLabel: string;
  priceInr: number;
  guestRange: string;
  nights: string;
  featured?: boolean;
  summary: string;
  idealTraditions: string;
  inclusions: string[];
  compare: {
    ceremonyVenue: string;
    receptionVenue: string;
    bridalSuite: string;
    guestRooms: string;
    culinary: string;
    floralDecor: string;
    photography: string;
    spaWellness: string;
    airportTransfers: string;
  };
}

export interface SeasonalOffer {
  id: string;
  title: string;
  period: string;
  benefit: string;
  detail: string;
}

export interface TraditionDay {
  day: string;
  title: string;
  events: {
    time: string;
    ritual: string;
    venue: string;
    note: string;
  }[];
}

export interface WeddingTradition {
  id: string;
  name: string;
  shortLabel: string;
  region: string;
  tagline: string;
  description: string;
  guestTypical: string;
  duration: string;
  keyElements: string[];
  image: string;
  imagePosition?: string;
  itinerary: TraditionDay[];
}

export interface HotelRoomType {
  name: string;
  sizeSqM: number;
  view: string;
  bedding: string;
  maxGuests: string;
}

export interface HotelProperty {
  id: string;
  name: string;
  tier: string;
  totalRooms: number;
  rateInr: number;
  walkToMainVenue: string;
  distanceMeters: string;
  elevationNote: string;
  checkInOut: string;
  poolAccess: string;
  diningOutlets: string[];
  wingHighlights: string[];
  idealFor: string;
  description: string;
  roomTypes: HotelRoomType[];
  signatureAmenity: string;
  image: string;
  imageAlt: string;
  plateIndex: number;
}

export interface CulinaryKitchen {
  id: string;
  name: string;
  cuisine: string;
  lead: string;
  description: string;
  dietary: DietaryTag[];
  sampleMenu: {
    starters: string[];
    mains: string[];
    liveCounters: string[];
    desserts: string[];
  };
}

export interface WellnessExperience {
  id: string;
  club: 'spa' | 'leisure';
  name: string;
  duration: string;
  guests: string;
  description: string;
}

export interface TeamMember {
  id: string;
  name: string;
  initials: string;
  role: string;
  experience: string;
  languages: string;
  specialty: string;
  email: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'Mandap & Pheras' | 'Sangeet & Gala' | 'Haldi & Mehendi' | 'Beachfront' | 'Dining & Decor';
  venue: string;
  couple: string;
  photographer: string;
  caption: string;
  image: string;
  isBeachCrop?: boolean;
  isAisleCrop?: boolean;
}

export interface RealWedding {
  id: string;
  couple: string;
  cities: string;
  date: string;
  guests: number;
  nights: number;
  tradition: string;
  venuesUsed: string[];
  headline: string;
  summary: string;
  story: string[];
  quote: string;
  image: string;
  isBeachCrop?: boolean;
}

export interface Testimonial {
  id: string;
  quote: string;
  name: string;
  relation: string;
  city: string;
  scale: string;
  date: string;
}

export interface Brochure {
  id: string;
  title: string;
  subtitle: string;
  pages: number;
  fileSize: string;
  language: string;
  updated: string;
  highlights: string[];
  previewSections: { heading: string; body: string }[];
}

export interface FaqItem {
  id: string;
  category: 'Planning' | 'Venues & Rules' | 'Dining' | 'Stays & Travel';
  question: string;
  answer: string;
}

export interface EstatePin {
  id: string;
  label: string;
  type: 'Hotel' | 'Venue' | 'Wellness' | 'Access';
  x: number;
  y: number;
  lat: number;
  lng: number;
  buggyMin: string;
  detail: string;
  capacity?: string;
}

export interface ShortlistItem {
  id: string;
  kind: 'Venue' | 'Package' | 'Hotel';
  name: string;
  meta: string;
}

export interface BudgetEstimate {
  guests: number;
  nights: number;
  functions: number;
  hotelTier: 'beach' | 'grand' | 'wing' | 'mixed';
  beverageTier: 'soft' | 'classic' | 'reserve';
  estimatedRooms: number;
  venueCostInr: number;
  cateringCostInr: number;
  roomsCostInr: number;
  decorEstimateInr: number;
  totalInr: number;
}

export interface InquiryRecord {
  refId: string;
  submittedAt: string;
  fullName: string;
  email: string;
  phone: string;
  city: string;
  weddingDate: string;
  nights: string;
  guests: string;
  tradition: string;
  preferredVenue: string;
  selectedPackage: string;
  selectedOffer: string;
  budgetRange: string;
  notes: string;
  shortlist: ShortlistItem[];
  estimateSummary?: string;
}
