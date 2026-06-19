/**
 * Admin API — delegates to domain services (Supabase-ready).
 */

export { getDashboardData } from "@/lib/domain/services/dashboard";
export { listBookings, getBookingById, updateBookingStatus } from "@/lib/domain/services/bookings";
export { listCalendarEntries } from "@/lib/domain/services/calendar";
export { listCountries, toggleCountryActive } from "@/lib/domain/services/countries";
export { listGalleryItems } from "@/lib/domain/services/gallery";
export {
  listMediaAssets,
  listMediaByCategory,

  getMediaById,
  getMediaBySlot,
} from "@/lib/domain/services/media";
export { listMessages, updateMessageStatus } from "@/lib/domain/services/messages";
export { getSettings, updateSettings } from "@/lib/domain/services/settings";
export { listStoriesAdmin } from "@/lib/domain/services/stories";
export {
  createTour,
  deleteTour,
  duplicateTour,
  getTourById,
  listAllToursAdmin,
  updateTour,
  updateTourStatus,
} from "@/lib/domain/services/tours";
export { listTravelers, getTravelerById } from "@/lib/domain/services/travelers";