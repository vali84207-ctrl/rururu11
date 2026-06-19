import {
  formDataToDomainTour,
  toAdminTour,
  toFeaturedJourney,
  toPublicTour,
  toTourDetail,
} from "@/lib/domain/mappers";
import { getState, updateState } from "@/lib/domain/store";
import type { DomainTour } from "@/lib/domain/types";
import type { TourFormData, TourStatus } from "@/types/admin";
import type { Tour } from "@/types";
import type { TourDetail } from "@/types/tour";

function sortByUpdated(tours: DomainTour[]): DomainTour[] {
  return [...tours].sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));
}

export function listPublishedTours(): Tour[] {
  return getState()
    .tours.filter((t) => t.status === "published")
    .map(toPublicTour);
}

export function listPublishedTourDetails(): TourDetail[] {
  return getState()
    .tours.filter((t) => t.status === "published")
    .map(toTourDetail);
}

export function listFeaturedJourneys() {
  return getState()
    .tours.filter((t) => t.status === "published" && t.isFeatured)
    .map(toFeaturedJourney);
}

export function listAllToursAdmin() {
  return sortByUpdated(getState().tours).map(toAdminTour);
}

export function getTourBySlug(slug: string): TourDetail | null {
  const tour = getState().tours.find((t) => t.slug === slug && t.status === "published");
  return tour ? toTourDetail(tour) : null;
}

export function getTourBySlugAdmin(slug: string): DomainTour | null {
  return getState().tours.find((t) => t.slug === slug) ?? null;
}

export function getTourById(id: string) {
  const tour = getState().tours.find((t) => t.id === id);
  return tour ? toAdminTour(tour) : null;
}

export function getTourSlugs(): string[] {
  return getState()
    .tours.filter((t) => t.status === "published")
    .map((t) => t.slug);
}

export function getSimilarTours(slug: string, limit = 3): TourDetail[] {
  return getSimilarTourItems(slug, limit).map(toTourDetail);
}

export function getSimilarTourItems(slug: string, limit = 3): DomainTour[] {
  const state = getState();
  const tour = state.tours.find((t) => t.slug === slug);
  if (!tour) return [];

  const slugs = [
    ...tour.similarSlugs,
    ...state.tours
      .filter((t) => t.slug !== slug && t.status === "published")
      .map((t) => t.slug),
  ];

  const unique = [...new Set(slugs)].slice(0, limit);

  return unique
    .map((s) => state.tours.find((t) => t.slug === s && t.status === "published"))
    .filter((t): t is DomainTour => t !== undefined);
}

export function getPublishedToursForBooking() {
  return getState()
    .tours.filter((t) => t.status === "published")
    .map((t) => ({ slug: t.slug, title: t.title }));
}

export function createTour(data: TourFormData): DomainTour {
  const tour = formDataToDomainTour(data);
  updateState((s) => ({ ...s, tours: [...s.tours, tour] }));
  return tour;
}

export function updateTour(id: string, data: TourFormData): DomainTour | null {
  let updated: DomainTour | null = null;
  updateState((s) => ({
    ...s,
    tours: s.tours.map((t) => {
      if (t.id !== id) return t;
      updated = formDataToDomainTour(data, t);
      return updated;
    }),
  }));
  return updated;
}

export function deleteTour(id: string): boolean {
  let found = false;
  updateState((s) => {
    found = s.tours.some((t) => t.id === id);
    return {
      ...s,
      tours: s.tours.filter((t) => t.id !== id),
      calendar: s.calendar.filter((c) => {
        const tour = s.tours.find((t) => t.id === id);
        return tour ? c.tourId !== id : true;
      }),
    };
  });
  return found;
}

export function duplicateTour(id: string): DomainTour | null {
  const source = getState().tours.find((t) => t.id === id);
  if (!source) return null;

  const copy: DomainTour = {
    ...structuredClone(source),
    id: `tour-${Date.now()}`,
    slug: `${source.slug}-copy`,
    title: `${source.title} (Copy)`,
    status: "draft",
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };

  updateState((s) => ({ ...s, tours: [...s.tours, copy] }));
  return copy;
}

export function updateTourStatus(id: string, status: TourStatus): boolean {
  let found = false;
  updateState((s) => ({
    ...s,
    tours: s.tours.map((t) => {
      if (t.id !== id) return t;
      found = true;
      return { ...t, status, updatedAt: new Date().toISOString() };
    }),
  }));
  return found;
}