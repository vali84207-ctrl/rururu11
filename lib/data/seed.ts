/**
 * @deprecated Use lib/domain/public.ts
 * Lazy accessors to avoid circular imports at module init.
 */
import { getActiveDestinations } from "@/lib/domain/services/countries";
import { listExperiences } from "@/lib/domain/services/experiences";
import { listPublishedStories } from "@/lib/domain/services/stories";
import { listPublishedTours } from "@/lib/domain/services/tours";

export function getSeedTours() {
  return listPublishedTours();
}

export function getSeedDestinations() {
  return getActiveDestinations();
}

export function getSeedExperiences() {
  return listExperiences();
}

export function getSeedStories() {
  return listPublishedStories();
}