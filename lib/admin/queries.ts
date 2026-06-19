import {
  adminBookings,
  adminCalendar,
  adminCountries,
  adminGallery,
  adminMessages,
  adminSettings,
  adminStories,
  adminTours,
  adminTravelers,
} from "@/lib/admin/data";
import type {
  AdminBooking,
  AdminCountry,
  AdminMessage,
  AdminSettings,
  AdminStory,
  AdminTour,
  AdminTraveler,
  CalendarEntry,
  DashboardData,
  GalleryItem,
} from "@/types/admin";

/**
 * Supabase-ready query layer.
 * Replace implementations with createServerClient() calls.
 */

export async function getDashboardData(): Promise<DashboardData> {
  const newRequests = adminBookings.filter((b) => b.status === "new").length;
  const upcomingTours = adminCalendar.filter(
    (c) => !c.isClosed && new Date(c.date) > new Date()
  ).length;
  const activeTravelers = adminBookings.filter((b) =>
    ["contacted", "negotiating", "confirmed"].includes(b.status)
  ).length;

  const tourBookingCounts = adminTours.map((tour) => ({
    title: tour.title,
    slug: tour.slug,
    bookings: adminBookings.filter((b) => b.tourId === tour.id).length,
  }));
  tourBookingCounts.sort((a, b) => b.bookings - a.bookings);

  return {
    newRequests,
    upcomingTours,
    activeTravelers,
    countries: adminCountries.filter((c) => c.isActive).length,
    revenuePlaceholder: "$48,200",
    popularJourneys: tourBookingCounts.slice(0, 3),
    recentBookings: [...adminBookings]
      .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
      .slice(0, 5),
    recentMessages: [...adminMessages]
      .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
      .slice(0, 5),
  };
}

export async function getTours(): Promise<AdminTour[]> {
  return [...adminTours].sort((a, b) =>
    b.updatedAt.localeCompare(a.updatedAt)
  );
}

export async function getTourById(id: string): Promise<AdminTour | null> {
  return adminTours.find((t) => t.id === id) ?? null;
}

export async function getBookings(): Promise<AdminBooking[]> {
  return [...adminBookings].sort((a, b) =>
    b.createdAt.localeCompare(a.createdAt)
  );
}

export async function getBookingById(id: string): Promise<AdminBooking | null> {
  return adminBookings.find((b) => b.id === id) ?? null;
}

export async function getTravelers(): Promise<AdminTraveler[]> {
  return [...adminTravelers].sort((a, b) =>
    b.createdAt.localeCompare(a.createdAt)
  );
}

export async function getTravelerById(
  id: string
): Promise<AdminTraveler | null> {
  return adminTravelers.find((t) => t.id === id) ?? null;
}

export async function getCalendarEntries(): Promise<CalendarEntry[]> {
  return [...adminCalendar].sort((a, b) => a.date.localeCompare(b.date));
}

export async function getCountries(): Promise<AdminCountry[]> {
  return [...adminCountries].sort((a, b) => a.name.localeCompare(b.name));
}

export async function getStories(): Promise<AdminStory[]> {
  return [...adminStories].sort((a, b) =>
    b.createdAt.localeCompare(a.createdAt)
  );
}

export async function getGalleryItems(): Promise<GalleryItem[]> {
  return [...adminGallery].sort((a, b) =>
    b.createdAt.localeCompare(a.createdAt)
  );
}

export async function getMessages(): Promise<AdminMessage[]> {
  return [...adminMessages].sort((a, b) =>
    b.createdAt.localeCompare(a.createdAt)
  );
}

export async function getMessageById(
  id: string
): Promise<AdminMessage | null> {
  return adminMessages.find((m) => m.id === id) ?? null;
}

export async function getSettings(): Promise<AdminSettings> {
  return { ...adminSettings };
}