import type { TourDifficulty } from "@/types";

export type TourImageVariant =
  | "desert-dusk"
  | "mountain-pass"
  | "tilework"
  | "bazaar"
  | "caravan"
  | "oasis"
  | "homestay"
  | "dawn";

export type TourPrice = {
  amount: number;
  currency: "USD";
  display: string;
};

export type TourQuickSummary = {
  travelStyle: string;
  difficulty: TourDifficulty;
  bestFor: string;
  accommodation: string;
  transport: string;
};

export type ItineraryDay = {
  day: number;
  title: string;
  location: string;
  description: string;
  highlights: string[];
};

export type RouteStop = {
  id: string;
  name: string;
  country: string;
  dayRange: string;
  x: number;
  y: number;
};

export type TourReview = {
  id: string;
  author: string;
  location: string;
  rating: number;
  date: string;
  text: string;
};

export type TourFAQ = {
  question: string;
  answer: string;
};

export type TourGalleryItem = {
  id: string;
  alt: string;
  variant: TourImageVariant;
};

export type TourDetail = {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  summary: string;
  imageAlt: string;
  heroVariant: TourImageVariant;
  countries: string[];
  duration: { days: number; nights: number };
  season: string;
  groupSize: { min: number; max: number };
  price: TourPrice;
  quickSummary: TourQuickSummary;
  itinerary: ItineraryDay[];
  routeStops: RouteStop[];
  included: string[];
  notIncluded: string[];
  gallery: TourGalleryItem[];
  reviews: TourReview[];
  faq: TourFAQ[];
  similarSlugs: string[];
};

export type TourListItem = Pick<
  TourDetail,
  | "id"
  | "slug"
  | "title"
  | "subtitle"
  | "summary"
  | "countries"
  | "duration"
  | "season"
  | "groupSize"
  | "price"
  | "heroVariant"
>;