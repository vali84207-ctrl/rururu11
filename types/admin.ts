export type TourStatus = "draft" | "published" | "archived";

export type BookingStatus =
  | "new"
  | "contacted"
  | "negotiating"
  | "confirmed"
  | "completed"
  | "cancelled";

export type MessageStatus = "unread" | "read" | "replied" | "archived";

export type StoryStatus = "draft" | "published";

export type AdminItineraryDay = {
  day: number;
  title: string;
  location: string;
  description: string;
};

export type AdminTour = {
  id: string;
  slug: string;
  title: string;
  countries: string[];
  durationDays: number;
  durationNights: number;
  season: string;
  price: number;
  priceDisplay: string;
  description: string;
  itinerary: AdminItineraryDay[];
  included: string[];
  excluded: string[];
  images: string[];
  videos: string[];
  status: TourStatus;
  createdAt: string;
  updatedAt: string;
};

export type AdminBooking = {
  id: string;
  reference: string;
  tourId: string;
  tourTitle: string;
  travelerId: string;
  travelerName: string;
  travelerEmail: string;
  status: BookingStatus;
  travelers: number;
  preferredDates: string;
  notes: string;
  createdAt: string;
  updatedAt: string;
};

export type AdminTraveler = {
  id: string;
  name: string;
  email: string;
  phone: string;
  country: string;
  interests: string[];
  travelHistory: string[];
  notes: string;
  createdAt: string;
};

export type CalendarEntry = {
  id: string;
  tourId: string;
  tourTitle: string;
  date: string;
  seatsTotal: number;
  seatsLeft: number;
  isClosed: boolean;
};

export type AdminCountry = {
  id: string;
  name: string;
  code: string;
  region: string;
  isActive: boolean;
  tourCount: number;
};

export type AdminStory = {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  author: string;
  status: StoryStatus;
  publishedAt: string | null;
  createdAt: string;
};

export type GalleryItem = {
  id: string;
  title: string;
  alt: string;
  tourId: string | null;
  tourTitle: string | null;
  slotKey: string;
  createdAt: string;
};

export type AdminMessage = {
  id: string;
  name: string;
  email: string;
  subject: string;
  body: string;
  status: MessageStatus;
  tourSlug: string | null;
  createdAt: string;
};

export type AdminSettings = {
  whatsapp: string;
  email: string;
  socialInstagram: string;
  socialFacebook: string;
  languages: string[];
  seoTitle: string;
  seoDescription: string;
};

export type DashboardData = {
  newRequests: number;
  upcomingTours: number;
  activeTravelers: number;
  countries: number;
  revenuePlaceholder: string;
  popularJourneys: { title: string; slug: string; bookings: number }[];
  recentBookings: AdminBooking[];
  recentMessages: AdminMessage[];
};

export type TourFormData = Omit<
  AdminTour,
  "id" | "createdAt" | "updatedAt" | "priceDisplay"
>;