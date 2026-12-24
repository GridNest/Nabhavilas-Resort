export type InquiryType =
  | "stay"
  | "wedding_banquet"
  | "dining"
  | "corporate"
  | "general";

export type InquiryStatus =
  | "new"
  | "contacted"
  | "proposal_sent"
  | "confirmed"
  | "archived";

export interface Inquiry {
  id: string;
  referenceCode: string;
  type: InquiryType;
  fullName: string;
  email: string;
  phone: string;
  checkIn?: string;
  checkOut?: string;
  guestsCount?: string;
  suiteOrVenuePreference?: string;
  message: string;
  status: InquiryStatus;
  staffNotes: string;
  emailAlertSentTo: string;
  emailAlertPreview: {
    subject: string;
    sentAt: string;
    channel: "Email (Active)";
  };
  createdAt: string;
  updatedAt: string;
}

export interface BookingSettings {
  bookingEngineUrl: string;
  bookingButtonLabel: string;
  passQueryParams: boolean;
  notificationEmail: string;
  reservationPhone: string;
  whatsappConciergeNumber: string;
  updatedAt: string;
}

export interface SuiteItem {
  id: string;
  name: string;
  tagline: string;
  category: string;
  areaSqFt: string;
  occupancy: string;
  view: string;
  tariffStarting: string;
  image: string;
  description: string;
  highlights: string[];
  roomServiceNote: string;
}

export interface DiningVenue {
  id: string;
  name: string;
  subtitle: string;
  cuisine: string;
  timings: string;
  dressCode: string;
  image: string;
  description: string;
  signatureDishes: string[];
}

export interface BanquetVenue {
  id: string;
  name: string;
  subtitle: string;
  capacityTheatre: string;
  capacityBanquet: string;
  areaSqFt: string;
  image: string;
  description: string;
  idealFor: string[];
}

export interface GalleryItem {
  id: string;
  title: string;
  category:
    | "Palace & Architecture"
    | "Suites & Villas"
    | "Dining & Culinary"
    | "Weddings & Banquets"
    | "Pool & Wellness";
  caption: string;
  image: string;
}
