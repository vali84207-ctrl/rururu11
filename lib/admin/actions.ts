"use server";

import {
  createTour as domainCreateTour,
  deleteTour as domainDeleteTour,
  duplicateTour as domainDuplicateTour,
  updateTour as domainUpdateTour,
  updateTourStatus as domainUpdateTourStatus,
  updateBookingStatus as domainUpdateBookingStatus,
  updateSettings as domainUpdateSettings,
  updateMessageStatus as domainUpdateMessageStatus,
} from "@/lib/domain/admin";
import { revalidatePath } from "next/cache";
import type { BookingStatus, TourFormData, TourStatus } from "@/types/admin";

type ActionResult = { success: boolean; message: string; id?: string };

function revalidateTourSurfaces() {
  revalidatePath("/");
  revalidatePath("/tours");
  revalidatePath("/tours/[slug]", "page");
  revalidatePath("/build-your-journey");
  revalidatePath("/destinations");
  revalidatePath("/contact");
  revalidatePath("/admin/tours");
  revalidatePath("/admin/calendar");
}

function revalidateCountrySurfaces() {
  revalidatePath("/");
  revalidatePath("/destinations");
  revalidatePath("/build-your-journey");
  revalidatePath("/admin/countries");
}

function revalidateSettingsSurfaces() {
  revalidatePath("/");
  revalidatePath("/contact");
  revalidatePath("/admin/settings");
}

export async function createTour(data: TourFormData): Promise<ActionResult> {
  const tour = domainCreateTour(data);
  revalidateTourSurfaces();
  return {
    success: true,
    message: "Tour created and synced across the site.",
    id: tour.id,
  };
}

export async function updateTour(
  id: string,
  data: TourFormData
): Promise<ActionResult> {
  domainUpdateTour(id, data);
  revalidateTourSurfaces();
  revalidatePath(`/admin/tours/${id}`);
  return { success: true, message: "Tour updated across all surfaces." };
}

export async function deleteTour(id: string): Promise<ActionResult> {
  domainDeleteTour(id);
  revalidateTourSurfaces();
  return { success: true, message: "Tour removed from catalog." };
}

export async function duplicateTour(id: string): Promise<ActionResult> {
  const copy = domainDuplicateTour(id);
  revalidateTourSurfaces();
  return {
    success: true,
    message: "Tour duplicated as draft.",
    id: copy?.id,
  };
}

export async function updateTourStatus(
  id: string,
  status: TourStatus
): Promise<ActionResult> {
  domainUpdateTourStatus(id, status);
  revalidateTourSurfaces();
  return { success: true, message: `Tour marked as ${status}.` };
}

export async function updateBookingStatus(
  id: string,
  status: BookingStatus
): Promise<ActionResult> {
  domainUpdateBookingStatus(id, status);
  revalidatePath("/admin/bookings");
  revalidatePath(`/admin/bookings/${id}`);
  return { success: true, message: `Booking updated to ${status}.` };
}

export async function updateSettings(
  data: Record<string, string | string[]>
): Promise<ActionResult> {
  domainUpdateSettings(data as Parameters<typeof domainUpdateSettings>[0]);
  revalidateSettingsSurfaces();
  return { success: true, message: "Settings synced globally." };
}

export async function deleteGalleryItem(id: string): Promise<ActionResult> {
  void id;
  revalidatePath("/admin/media");
  return {
    success: true,
    message: "Use the Media workspace to delete local image files.",
  };
}

export async function updateMessageStatus(
  id: string,
  status: string
): Promise<ActionResult> {
  domainUpdateMessageStatus(id, status);
  revalidatePath("/admin/messages");
  return { success: true, message: "Message updated." };
}

export async function toggleCountryActive(id: string): Promise<ActionResult> {
  const { toggleCountryActive: toggle } = await import("@/lib/domain/admin");
  toggle(id);
  revalidateCountrySurfaces();
  return { success: true, message: "Country status synced across the site." };
}