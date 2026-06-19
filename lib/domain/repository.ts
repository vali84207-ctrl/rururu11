/**
 * Repository contract for Supabase migration.
 * Implement each method with supabase.from(table) queries.
 */

import type { AdminSettings, BookingStatus, TourFormData, TourStatus } from "@/types/admin";
import type { BookingRequestInput, DomainState } from "@/lib/domain/types";

export type DomainRepository = {
  readState(): Promise<DomainState>;

  // Tours
  createTour(data: TourFormData): Promise<string>;
  updateTour(id: string, data: TourFormData): Promise<void>;
  deleteTour(id: string): Promise<void>;
  updateTourStatus(id: string, status: TourStatus): Promise<void>;

  // Bookings
  createBookingFromRequest(input: BookingRequestInput): Promise<string>;
  updateBookingStatus(id: string, status: BookingStatus): Promise<void>;

  // Countries
  toggleCountryActive(id: string): Promise<void>;

  // Settings
  updateSettings(data: Partial<AdminSettings>): Promise<void>;

  // Messages
  updateMessageStatus(id: string, status: string): Promise<void>;
};

/** Current: in-memory via lib/domain/services. Swap export when Supabase is ready. */
export const repositoryMode = "memory" as const;