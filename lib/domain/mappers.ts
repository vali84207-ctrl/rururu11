import type { AdminTour, TourFormData } from "@/types/admin";
import type { Story, Tour } from "@/types";
import { buildFilepath, getSlot, storySlot, tourHeroSlot } from "@/lib/images";
import type { TourDetail } from "@/types/tour";
import type {
  ContactConfig,
  DomainTour,
  FeaturedJourney,
  HomeStory,
} from "@/lib/domain/types";

export function formatPrice(amount: number): string {
  return `$${amount.toLocaleString("en-US")}`;
}

export function toPublicTour(tour: DomainTour): Tour {
  return {
    id: tour.id,
    slug: tour.slug,
    title: tour.title,
    subtitle: tour.subtitle,
    destinationSlugs: tour.routeStops.map((s) => s.id),
    duration: tour.duration,
    difficulty: tour.quickSummary.difficulty,
    summary: tour.summary,
    imageAlt: tour.imageAlt,
  };
}

export function toTourDetail(tour: DomainTour): TourDetail {
  const { status, pullQuote, isFeatured, createdAt, updatedAt, ...detail } =
    tour;
  void status;
  void pullQuote;
  void isFeatured;
  void createdAt;
  void updatedAt;
  return detail;
}

export function toAdminTour(tour: DomainTour): AdminTour {
  return {
    id: tour.id,
    slug: tour.slug,
    title: tour.title,
    countries: tour.countries,
    durationDays: tour.duration.days,
    durationNights: tour.duration.nights,
    season: tour.season,
    price: tour.price.amount,
    priceDisplay: tour.price.display,
    description: tour.summary,
    itinerary: tour.itinerary.map((d) => ({
      day: d.day,
      title: d.title,
      location: d.location,
      description: d.description,
    })),
    included: tour.included,
    excluded: tour.notIncluded,
    images: tour.gallery.map((g) => {
      const slot = getSlot(g.slotKey);
      return buildFilepath(slot.category, slot.filename);
    }),
    videos: [],
    status: tour.status,
    createdAt: tour.createdAt,
    updatedAt: tour.updatedAt,
  };
}

export function toFeaturedJourney(tour: DomainTour): FeaturedJourney {
  return {
    slug: tour.slug,
    title: tour.title,
    subtitle: tour.subtitle,
    duration: `${tour.duration.days} days`,
    countries:
      tour.countries.length > 2
        ? `${tour.countries.length} countries`
        : tour.countries.join(" · "),
    season: tour.season,
    groupSize: `Max ${tour.groupSize.max}`,
    price: tour.price.display,
    pullQuote: tour.pullQuote,
    description: tour.summary,
    imageSlot: tourHeroSlot(tour.slug),
    imageAlt: tour.imageAlt,
    imageSources: [],
  };
}

export function toHomeStory(
  story: {
    slug: string;
    title: string;
    excerpt: string;
    author: string;
    publishedAt: string | null;
  },
  index: number
): HomeStory {
  const roles = ["Guide · Samarkand", "Traveler · 2025", "Traveler · 2025"];
  const readTimes = [6, 8, 12];

  return {
    slug: story.slug,
    title: story.title,
    excerpt: story.excerpt,
    author: story.author,
    role: roles[index] ?? "Silk Road Journeys",
    readTime: readTimes[index] ?? 6,
    imageSlot: storySlot(story.slug),
    imageAlt: story.title,
    imageSources: [],
    featured: index === 0,
  };
}

export function toPublicStory(story: {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  author: string;
  publishedAt: string | null;
}): Story {
  return {
    id: story.id,
    slug: story.slug,
    title: story.title,
    excerpt: story.excerpt,
    author: story.author,
    publishedAt: story.publishedAt ?? new Date().toISOString(),
    readTimeMinutes: 6,
    imageAlt: story.title,
  };
}

export function toContactConfig(settings: {
  whatsapp: string;
  email: string;
  languages: string[];
}): ContactConfig {
  const digits = settings.whatsapp.replace(/\D/g, "");
  return {
    whatsapp: {
      number: settings.whatsapp,
      display: settings.whatsapp.replace(/(\+\d{3})(\d{2})(\d{3})(\d{2})(\d{2})/, "$1 $2 $3 $4 $5"),
      href: `https://wa.me/${digits}`,
    },
    email: {
      address: settings.email,
      href: `mailto:${settings.email}`,
    },
    support: "24/7 support on active trips",
    languages: settings.languages,
  };
}

export function formDataToDomainTour(
  data: TourFormData,
  existing?: DomainTour
): DomainTour {
  const id = existing?.id ?? `tour-${Date.now()}`;
  const now = new Date().toISOString();

  return {
    id,
    slug: data.slug,
    title: data.title,
    subtitle: data.countries.join(" · "),
    summary: data.description,
    imageAlt: data.title,
    heroVariant: existing?.heroVariant ?? "tilework",
    countries: data.countries,
    duration: { days: data.durationDays, nights: data.durationNights },
    season: data.season,
    groupSize: existing?.groupSize ?? { min: 2, max: 8 },
    price: {
      amount: data.price,
      currency: "USD",
      display: `From ${formatPrice(data.price)}`,
    },
    quickSummary: existing?.quickSummary ?? {
      travelStyle: "Cultural",
      difficulty: "gentle",
      bestFor: "Curious travelers",
      accommodation: "Boutique hotels",
      transport: "Private transfers",
    },
    itinerary: data.itinerary.map((d) => ({
      ...d,
      highlights: [],
    })),
    routeStops: existing?.routeStops ?? [],
    included: data.included,
    notIncluded: data.excluded,
    gallery: existing?.gallery ?? [],
    reviews: existing?.reviews ?? [],
    faq: existing?.faq ?? [],
    similarSlugs: existing?.similarSlugs ?? [],
    status: data.status,
    pullQuote: existing?.pullQuote ?? data.description,
    isFeatured: existing?.isFeatured ?? false,
    createdAt: existing?.createdAt ?? now,
    updatedAt: now,
  };
}