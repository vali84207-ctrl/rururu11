import { BookingStatusSelect } from "@/components/admin/bookings/BookingStatusSelect";
import { AdminButton } from "@/components/admin/shared/AdminButton";
import { AdminCard } from "@/components/admin/shared/AdminCard";
import { AdminPageHeader } from "@/components/admin/shared/AdminPageHeader";
import { StatusBadge } from "@/components/admin/shared/StatusBadge";
import { getBookingById } from "@/lib/admin/queries";
import Link from "next/link";
import { notFound } from "next/navigation";

type PageProps = {
  params: Promise<{ id: string }>;
};

export default async function AdminBookingDetailPage({ params }: PageProps) {
  const { id } = await params;
  const booking = await getBookingById(id);

  if (!booking) {
    notFound();
  }

  return (
    <>
      <AdminPageHeader
        title={booking.reference}
        description={`${booking.tourTitle} · ${booking.preferredDates}`}
        actions={<StatusBadge status={booking.status} />}
      />

      <div className="grid max-w-4xl gap-6">
        <AdminCard>
          <h2 className="mb-4 font-sans text-sm font-semibold">Update status</h2>
          <BookingStatusSelect bookingId={booking.id} current={booking.status} />
        </AdminCard>

        <AdminCard>
          <h2 className="mb-4 font-sans text-sm font-semibold">Traveler</h2>
          <dl className="grid gap-3 sm:grid-cols-2">
            <div>
              <dt className="font-sans text-xs text-[var(--admin-muted)]">Name</dt>
              <dd className="font-sans text-sm font-medium">
                <Link
                  href={`/admin/travelers/${booking.travelerId}`}
                  className="text-[var(--admin-accent)]"
                >
                  {booking.travelerName}
                </Link>
              </dd>
            </div>
            <div>
              <dt className="font-sans text-xs text-[var(--admin-muted)]">Email</dt>
              <dd className="font-sans text-sm">{booking.travelerEmail}</dd>
            </div>
            <div>
              <dt className="font-sans text-xs text-[var(--admin-muted)]">Travelers</dt>
              <dd className="font-sans text-sm">{booking.travelers}</dd>
            </div>
            <div>
              <dt className="font-sans text-xs text-[var(--admin-muted)]">Journey</dt>
              <dd className="font-sans text-sm">{booking.tourTitle}</dd>
            </div>
          </dl>
        </AdminCard>

        {booking.notes && (
          <AdminCard>
            <h2 className="mb-3 font-sans text-sm font-semibold">Notes</h2>
            <p className="font-sans text-sm leading-relaxed text-[var(--admin-muted)]">
              {booking.notes}
            </p>
          </AdminCard>
        )}

        <AdminButton
          href={`mailto:${booking.travelerEmail}?subject=Re: ${booking.reference}`}
          variant="secondary"
        >
          Email traveler
        </AdminButton>
      </div>
    </>
  );
}