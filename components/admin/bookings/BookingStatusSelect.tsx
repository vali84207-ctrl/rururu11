"use client";

import { useRouter } from "next/navigation";
import { useTransition } from "react";
import { updateBookingStatus } from "@/lib/admin/actions";
import type { BookingStatus } from "@/types/admin";

const statuses: BookingStatus[] = [
  "new",
  "contacted",
  "negotiating",
  "confirmed",
  "completed",
  "cancelled",
];

type BookingStatusSelectProps = {
  bookingId: string;
  current: BookingStatus;
};

export function BookingStatusSelect({
  bookingId,
  current,
}: BookingStatusSelectProps) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();

  return (
    <select
      value={current}
      disabled={pending}
      onChange={(e) => {
        startTransition(async () => {
          await updateBookingStatus(bookingId, e.target.value as BookingStatus);
          router.refresh();
        });
      }}
      className="rounded border border-[var(--admin-border)] bg-white px-3 py-2 font-sans text-sm font-medium capitalize"
    >
      {statuses.map((s) => (
        <option key={s} value={s}>
          {s}
        </option>
      ))}
    </select>
  );
}