import {
  getDashboardData as getDashboard,
  getBookingById,
  getSettings,
  getTourById,
  getTravelerById,
  listAllToursAdmin,
  listBookings,
  listCalendarEntries,
  listCountries,
  listGalleryItems,
  listMediaAssets,

  listMessages,
  listStoriesAdmin,
  listTravelers,
} from "@/lib/domain/admin";
import {
  hydrateMediaFromDisk,
  listMediaSlotStatuses,
} from "@/lib/domain/services/media";
import { ImageManager } from "@/lib/images/server";

/**
 * Admin queries — delegates to domain layer.
 */

export async function getDashboardData() {
  return getDashboard();
}

export async function getTourSlugs() {
  const tours = await listAllToursAdmin();
  return tours.map((t) => t.slug);
}

export async function getTourBySlug(slug: string) {
  const tours = await listAllToursAdmin();
  return tours.find((t) => t.slug === slug) ?? null;
}

export async function getSimilarTours(slug: string, limit = 3) {
  const tours = await listAllToursAdmin();
  const tour = tours.find((t) => t.slug === slug);
  if (!tour) return [];
  return tours.filter((t) => t.slug !== slug).slice(0, limit);
}

export async function getMediaPageData() {
  await hydrateMediaFromDisk();

  const assets = listMediaAssets();
  const slots = await listMediaSlotStatuses();

  const resolvedEntries = await Promise.all(
    assets.map(async (asset) => {
      if (asset.slotKey) {
        const resolved = await ImageManager.resolve(asset.slotKey);
        return [asset.id, resolved.sources] as const;
      }

      const sources: string[] = [];
      if (await ImageManager.localFileExists(asset.filepath)) {
        sources.push(asset.filepath);
      }
      if (asset.externalUrl) {
        sources.push(asset.externalUrl);
      }

      return [asset.id, sources] as const;
    })
  );

  return {
    assets,
    slots,
    resolvedSources: Object.fromEntries(resolvedEntries),
  };
}

export {
  getTourById,
  listAllToursAdmin as getTours,
  getBookingById,
  listBookings as getBookings,
  getTravelerById,
  listTravelers as getTravelers,
  listCalendarEntries as getCalendarEntries,
  listCountries as getCountries,
  listStoriesAdmin as getStories,
  listGalleryItems as getGalleryItems,
  listMessages as getMessages,
  getSettings,
};