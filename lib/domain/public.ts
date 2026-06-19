/**
 * Public site API — single source of truth for all visitor-facing data.
 * Replace service internals with Supabase; keep these signatures stable.
 */

import type { HomePageData } from "@/lib/domain/types";

export {
  getActiveCorridor,
  getActiveDestinations,
  getActiveTimeline,
  getJourneyBuilderCountries,
} from "@/lib/domain/services/countries";
export { listExperiences } from "@/lib/domain/services/experiences";
export { getContactConfig } from "@/lib/domain/services/settings";
export {
  getHomeStories,
  listPublishedStories,
} from "@/lib/domain/services/stories";
export {
  getPublishedToursForBooking,
  getSimilarTours,
  getTourBySlug,
  getTourSlugs,
  listFeaturedJourneys,
  listPublishedTours,
} from "@/lib/domain/services/tours";

export async function getHomePageData(): Promise<HomePageData> {
  const [
    { getContactConfig },
    { getActiveTimeline, getActiveCorridor },
    { listFeaturedJourneys },
    { getHomeStories },
    { ImageManager },
  ] = await Promise.all([
    import("@/lib/domain/services/settings"),
    import("@/lib/domain/services/countries"),
    import("@/lib/domain/services/tours"),
    import("@/lib/domain/services/stories"),
    import("@/lib/images/server"),
  ]);

  const [journeys, stories] = await Promise.all([
    listFeaturedJourneys(),
    getHomeStories(),
  ]);

  const [featuredJourneys, homeStories] = await Promise.all([
    Promise.all(
      journeys.map(async (journey) => {
        const resolved = await ImageManager.resolve(journey.imageSlot);
        return { ...journey, imageSources: resolved.sources };
      })
    ),
    Promise.all(
      stories.map(async (story) => {
        const resolved = await ImageManager.resolve(story.imageSlot);
        return { ...story, imageSources: resolved.sources };
      })
    ),
  ]);

  return {
    contact: getContactConfig(),
    featuredJourneys,
    timeline: getActiveTimeline(),
    corridor: getActiveCorridor(),
    stories: homeStories,
  };
}