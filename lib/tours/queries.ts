import { getSimilarTourItems } from "@/lib/domain/services/tours";
import {
  getTourBySlug as getBySlug,
  getTourSlugs as getSlugs,
} from "@/lib/domain/public";
import type { TourListItem } from "@/types/tour";

/**
 * Public tour queries — delegates to domain layer.
 */

export async function getTourSlugs(): Promise<string[]> {
  return getSlugs();
}

export async function getTourBySlug(slug: string) {
  return getBySlug(slug);
}

export async function getSimilarTours(
  slug: string,
  limit = 3
): Promise<TourListItem[]> {
  return getSimilarTourItems(slug, limit).map((t) => ({
    id: t.id,
    slug: t.slug,
    title: t.title,
    subtitle: t.subtitle,
    summary: t.summary,
    countries: t.countries,
    duration: t.duration,
    season: t.season,
    groupSize: t.groupSize,
    price: t.price,
    heroVariant: t.heroVariant,
  }));
}