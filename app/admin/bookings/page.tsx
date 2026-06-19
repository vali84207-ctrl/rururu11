import { AdminCard } from "@/components/admin/shared/AdminCard";
import { AdminPageHeader } from "@/components/admin/shared/AdminPageHeader";
import { StatusBadge } from "@/components/admin/shared/StatusBadge";
import { getBookings } from "@/lib/admin/queries";
import Link from "next/link";

export default async function AdminBookingsPage() {
  const bookings = await getBookings();

  return (
    <>
      <AdminPageHeader
        title="Bookings"
        description="Track every request from first contact to completion."
      />

      <AdminCard padding={false}>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[720px]">
            <thead>
              <tr className="border-b border-[var(--admin-border)] text-left">
                <th className="px-5 py-3 font-sans text-xs font-medium uppercase tracking-wide text-[var(--admin-muted)]">
                  Reference
                </th>
                <th className="px-5 py-3 font-sans text-xs font-medium uppercase tracking-wide text-[var(--admin-muted)]">
                  Traveler
                </th>
                <th className="px-5 py-3 font-sans text-xs font-medium uppercase tracking-wide text-[var(--admin-muted)]">
                  Journey
                </th>
                <th className="px-5 py-3 font-sans text-xs font-medium uppercase tracking-wide text-[var(--admin-muted)]">
                  Dates
                </th>
                <th className="px-5 py-3 font-sans text-xs font-medium uppercase tracking-wide text-[var(--admin-muted)]">
                  Status
                </th>
              </tr>
            </thead>
            <tbody>
              {bookings.map((booking) => (
                <tr
                  key={booking.id}
                  className="border-b border-[var(--admin-border)] last:border-0"
                >
                  <td className="px-5 py-4">
                    <Link
                      href={`/admin/bookings/${booking.id}`}
                      className="font-sans text-sm font-medium text-[var(--admin-accent)]"
                    >
                      {booking.reference}
                    </Link>
                  </td>
                  <td className="px-5 py-4">
                    <p className="font-sans text-sm text-[var(--admin-text)]">
                      {booking.travelerName}
                    </p>
                    <p className="font-sans text-xs text-[var(--admin-muted)]">
                      {booking.travelers} travelers
                    </p>
                  </td>
                  <td className="px-5 py-4 font-sans text-sm text-[var(--admin-muted)]">
                    {booking.tourTitle}
                  </td>
                  <td className="px-5 py-4 font-sans text-sm text-[var(--admin-muted)]">
                    {booking.preferredDates}
                  </td>
                  <td className="px-5 py-4">
                    <StatusBadge status={booking.status} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </AdminCard>
    </>
  );
}