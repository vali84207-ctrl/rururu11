"use server";

import { createBookingFromRequest } from "@/lib/domain/services/bookings";
import { revalidatePath } from "next/cache";

export type BookingActionResult = {
  success: boolean;
  reference?: string;
  message: string;
};

export async function submitBookingRequest(
  formData: FormData
): Promise<BookingActionResult> {
  const name = formData.get("name") as string;
  const email = formData.get("email") as string;
  const inquiry = (formData.get("inquiry") as string) || "general";
  const message = formData.get("message") as string;
  const tourSlug = (formData.get("tour") as string) || undefined;
  const travelers = formData.get("travelers")
    ? Number(formData.get("travelers"))
    : undefined;
  const dates = (formData.get("dates") as string) || undefined;
  const phone = (formData.get("phone") as string) || undefined;

  if (!name || !email || !message) {
    return { success: false, message: "Please fill in all required fields." };
  }

  const { booking } = createBookingFromRequest({
    name,
    email,
    phone,
    inquiry,
    message,
    tourSlug,
    travelers,
    dates,
  });

  revalidatePath("/admin");
  revalidatePath("/admin/bookings");
  revalidatePath("/admin/travelers");
  revalidatePath("/admin/messages");
  revalidatePath("/admin/calendar");

  return {
    success: true,
    reference: booking.reference,
    message: `Request received — reference ${booking.reference}. We reply within one business day.`,
  };
}