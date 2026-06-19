import { tourDetails } from "@/lib/tours/data";
import type { TourDetail, TourListItem } from "@/types/tour";

/**
 * Supabase-ready query layer.
 * Replace implementations with createServerClient() calls when backend connects.
 */

export async function getTourSlugs(): Promise<string[]> {
  return tourDetails.map((tour) => tour.slug);
}

export async function getTourBySlug(
  slug: string
): Promise<TourDetail | null> {
  return tourDetails.find((tour) => tour.slug === slug) ?? null;
}

export async function getSimilarTours(
  slug: string,
  limit = 3
): Promise<TourListItem[]> {
  const tour = await getTourBySlug(slug);
  if (!tour) return [];

  const prioritized = tour.similarSlugs.filter((s) => s !== slug);
  const fallback = tourDetails
    .map((t) => t.slug)
    .filter((s) => s !== slug && !prioritized.includes(s));

  const slugs = [...prioritized, ...fallback].slice(0, limit);

  return slugs
    .map((s) => tourDetails.find((t) => t.slug === s))
    .filter((t): t is TourDetail => t !== undefined)
    .map(toListItem);
}

function toListItem(tour: TourDetail): TourListItem {
  return {
    id: tour.id,
    slug: tour.slug,
    title: tour.title,
    subtitle: tour.subtitle,
    summary: tour.summary,
    countries: tour.countries,
    duration: tour.duration,
    season: tour.season,
    groupSize: tour.groupSize,
    price: tour.price,
    heroVariant: tour.heroVariant,
  };
}