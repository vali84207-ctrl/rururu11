import type {
  AdminBooking,
  AdminCountry,
  AdminMessage,
  AdminSettings,
  AdminStory,
  AdminTour,
  AdminTraveler,
  CalendarEntry,
  GalleryItem,
  TourFormData,
  TourStatus,
} from "@/types/admin";
import type { Destination, Experience, Story, Tour } from "@/types";
import type { MediaAsset } from "@/types/media";
import type { TourDetail } from "@/types/tour";

/** Canonical tour — single source for public + admin surfaces */
export type DomainTour = TourDetail & {
  status: TourStatus;
  pullQuote: string;
  isFeatured: boolean;
  createdAt: string;
  updatedAt: string;
};

export type TimelineEntry = {
  id: string;
  countryId: string;
  era: string;
  place: string;
  modern: string;
  story: string;
  order: number;
};

export type DomainDestination = Destination & {
  countryName: string;
  countryCode: string;
};

export type ContactConfig = {
  whatsapp: { number: string; display: string; href: string };
  email: { address: string; href: string };
  support: string;
  languages: string[];
};

export type FeaturedJourney = {
  slug: string;
  title: string;
  subtitle: string;
  duration: string;
  countries: string;
  season: string;
  groupSize: string;
  price: string;
  pullQuote: string;
  description: string;
  imageSlot: string;
  imageAlt: string;
  imageSources: string[];
};

export type HomeStory = {
  slug: string;
  title: string;
  excerpt: string;
  author: string;
  role: string;
  readTime: number;
  imageSlot: string;
  imageAlt: string;
  imageSources: string[];
  featured: boolean;
};

export type BookingRequestInput = {
  name: string;
  email: string;
  phone?: string;
  inquiry: string;
  message: string;
  tourSlug?: string;
  travelers?: number;
  dates?: string;
};

export type DomainState = {
  tours: DomainTour[];
  bookings: AdminBooking[];
  travelers: AdminTraveler[];
  messages: AdminMessage[];
  calendar: CalendarEntry[];
  countries: AdminCountry[];
  timeline: TimelineEntry[];
  corridor: string[];
  stories: AdminStory[];
  gallery: GalleryItem[];
  media: MediaAsset[];
  destinations: DomainDestination[];
  experiences: Experience[];
  settings: AdminSettings;
};

export type HomePageData = {
  contact: ContactConfig;
  featuredJourneys: FeaturedJourney[];
  timeline: TimelineEntry[];
  corridor: string[];
  stories: HomeStory[];
};

export type {
  AdminBooking,
  AdminCountry,
  AdminMessage,
  AdminSettings,
  AdminStory,
  AdminTour,
  AdminTraveler,
  BookingRequestInput as BookingInput,
  CalendarEntry,
  Destination,
  Experience,
  GalleryItem,
  Story,
  Tour,
  TourDetail,
  TourFormData,
};