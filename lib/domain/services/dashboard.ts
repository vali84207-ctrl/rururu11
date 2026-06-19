import { getState } from "@/lib/domain/store";
import type { DashboardData } from "@/types/admin";

export function getDashboardData(): DashboardData {
  const state = getState();
  const newRequests = state.bookings.filter((b) => b.status === "new").length;
  const upcomingTours = state.calendar.filter(
    (c) => !c.isClosed && new Date(c.date) > new Date()
  ).length;
  const activeTravelers = state.bookings.filter((b) =>
    ["contacted", "negotiating", "confirmed"].includes(b.status)
  ).length;

  const tourBookingCounts = state.tours.map((tour) => ({
    title: tour.title,
    slug: tour.slug,
    bookings: state.bookings.filter((b) => b.tourId === tour.id).length,
  }));
  tourBookingCounts.sort((a, b) => b.bookings - a.bookings);

  return {
    newRequests,
    upcomingTours,
    activeTravelers,
    countries: state.countries.filter((c) => c.isActive).length,
    revenuePlaceholder: "$48,200",
    popularJourneys: tourBookingCounts.slice(0, 3),
    recentBookings: [...state.bookings]
      .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
      .slice(0, 5),
    recentMessages: [...state.messages]
      .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
      .slice(0, 5),
  };
}