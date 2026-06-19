"use server";

import { revalidatePath } from "next/cache";
import type { BookingStatus, TourFormData, TourStatus } from "@/types/admin";

type ActionResult = { success: boolean; message: string; id?: string };

/**
 * Supabase-ready server actions.
 * Replace bodies with supabase.from(...).insert/update/delete calls.
 */

export async function createTour(
  data: TourFormData
): Promise<ActionResult> {
  void data;
  revalidatePath("/admin/tours");
  return {
    success: true,
    message: "Tour created. Connect Supabase to persist.",
    id: "tour-new",
  };
}

export async function updateTour(
  id: string,
  data: TourFormData
): Promise<ActionResult> {
  void id;
  void data;
  revalidatePath("/admin/tours");
  revalidatePath(`/admin/tours/${id}`);
  return { success: true, message: "Tour updated. Connect Supabase to persist." };
}

export async function deleteTour(id: string): Promise<ActionResult> {
  void id;
  revalidatePath("/admin/tours");
  return { success: true, message: "Tour deleted. Connect Supabase to persist." };
}

export async function duplicateTour(id: string): Promise<ActionResult> {
  void id;
  revalidatePath("/admin/tours");
  return {
    success: true,
    message: "Tour duplicated. Connect Supabase to persist.",
    id: "tour-copy",
  };
}

export async function updateTourStatus(
  id: string,
  status: TourStatus
): Promise<ActionResult> {
  void id;
  revalidatePath("/admin/tours");
  return { success: true, message: `Tour marked as ${status}.` };
}

export async function updateBookingStatus(
  id: string,
  status: BookingStatus
): Promise<ActionResult> {
  revalidatePath("/admin/bookings");
  revalidatePath(`/admin/bookings/${id}`);
  return { success: true, message: `Booking updated to ${status}.` };
}

export async function updateSettings(
  data: Record<string, string | string[]>
): Promise<ActionResult> {
  void data;
  revalidatePath("/admin/settings");
  return { success: true, message: "Settings saved. Connect Supabase to persist." };
}

export async function deleteGalleryItem(id: string): Promise<ActionResult> {
  void id;
  revalidatePath("/admin/gallery");
  return { success: true, message: "Image removed. Connect Supabase to persist." };
}

export async function updateMessageStatus(
  id: string,
  status: string
): Promise<ActionResult> {
  void id;
  void status;
  revalidatePath("/admin/messages");
  return { success: true, message: "Message updated." };
}