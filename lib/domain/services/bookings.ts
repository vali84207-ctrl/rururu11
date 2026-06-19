import { getState, updateState } from "@/lib/domain/store";
import type { BookingRequestInput } from "@/lib/domain/types";
import type { BookingStatus } from "@/types/admin";

function generateReference(): string {
  const num = getState().bookings.length + 42;
  return `SRJ-${new Date().getFullYear()}-${String(num).padStart(4, "0")}`;
}

function findOrCreateTraveler(input: BookingRequestInput) {
  const state = getState();
  const existing = state.travelers.find(
    (t) => t.email.toLowerCase() === input.email.toLowerCase()
  );

  if (existing) {
    return existing.id;
  }

  const id = `trav-${Date.now()}`;
  const traveler = {
    id,
    name: input.name,
    email: input.email,
    phone: input.phone ?? "",
    country: "",
    interests: [] as string[],
    travelHistory: [] as string[],
    notes: input.message,
    createdAt: new Date().toISOString(),
  };

  updateState((s) => ({ ...s, travelers: [...s.travelers, traveler] }));
  return id;
}

function reserveCalendarSeat(tourId: string, dates: string, travelers: number) {
  const state = getState();
  const openEntry = state.calendar.find(
    (c) =>
      c.tourId === tourId &&
      !c.isClosed &&
      c.seatsLeft >= travelers
  );

  if (!openEntry) return null;

  updateState((s) => ({
    ...s,
    calendar: s.calendar.map((c) =>
      c.id === openEntry.id
        ? {
            ...c,
            seatsLeft: c.seatsLeft - travelers,
            isClosed: c.seatsLeft - travelers <= 0,
          }
        : c
    ),
  }));

  return openEntry.id;
}

export function createBookingFromRequest(input: BookingRequestInput) {
  const state = getState();
  const tour = input.tourSlug
    ? state.tours.find((t) => t.slug === input.tourSlug)
    : null;

  const travelerId = findOrCreateTraveler(input);
  const now = new Date().toISOString();
  const bookingId = `book-${Date.now()}`;
  const messageId = `msg-${Date.now()}`;

  const booking = {
    id: bookingId,
    reference: generateReference(),
    tourId: tour?.id ?? "",
    tourTitle: tour?.title ?? "Custom journey",
    travelerId,
    travelerName: input.name,
    travelerEmail: input.email,
    status: "new" as BookingStatus,
    travelers: input.travelers ?? 1,
    preferredDates: input.dates ?? "Flexible",
    notes: input.message,
    createdAt: now,
    updatedAt: now,
  };

  const message = {
    id: messageId,
    name: input.name,
    email: input.email,
    subject: tour
      ? `${tour.title} — booking request`
      : input.inquiry === "custom-journey"
        ? "Custom journey inquiry"
        : "Website inquiry",
    body: input.message,
    status: "unread" as const,
    tourSlug: input.tourSlug ?? null,
    createdAt: now,
  };

  updateState((s) => ({
    ...s,
    bookings: [booking, ...s.bookings],
    messages: [message, ...s.messages],
  }));

  if (tour?.id && input.dates) {
    reserveCalendarSeat(tour.id, input.dates, input.travelers ?? 1);
  }

  return { booking, message, travelerId };
}

export function listBookings() {
  return [...getState().bookings].sort((a, b) =>
    b.createdAt.localeCompare(a.createdAt)
  );
}

export function getBookingById(id: string) {
  return getState().bookings.find((b) => b.id === id) ?? null;
}

export function updateBookingStatus(id: string, status: BookingStatus) {
  let found = false;
  updateState((s) => ({
    ...s,
    bookings: s.bookings.map((b) => {
      if (b.id !== id) return b;
      found = true;
      return { ...b, status, updatedAt: new Date().toISOString() };
    }),
  }));
  return found;
}