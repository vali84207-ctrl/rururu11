import { AdminCard } from "@/components/admin/shared/AdminCard";
import { AdminPageHeader } from "@/components/admin/shared/AdminPageHeader";
import { AdminStat } from "@/components/admin/shared/AdminStat";
import { StatusBadge } from "@/components/admin/shared/StatusBadge";
import { getDashboardData } from "@/lib/admin/queries";
import Link from "next/link";

export default async function AdminDashboardPage() {
  const data = await getDashboardData();

  return (
    <>
      <AdminPageHeader
        title="Dashboard"
        description="What needs your attention today."
      />

      <div className="mb-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
        <AdminStat
          label="New requests"
          value={data.newRequests}
          href="/admin/bookings"
          highlight={data.newRequests > 0}
        />
        <AdminStat
          label="Upcoming tours"
          value={data.upcomingTours}
          href="/admin/calendar"
        />
        <AdminStat
          label="Active travelers"
          value={data.activeTravelers}
          href="/admin/travelers"
        />
        <AdminStat
          label="Countries"
          value={data.countries}
          href="/admin/countries"
        />
        <AdminStat label="Revenue" value={data.revenuePlaceholder} />
        <AdminStat
          label="Published tours"
          value={data.popularJourneys.length}
          href="/admin/tours"
        />
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <AdminCard>
          <h2 className="mb-4 font-sans text-sm font-semibold text-[var(--admin-text)]">
            Popular journeys
          </h2>
          <ul className="flex flex-col gap-3">
            {data.popularJourneys.map((journey, i) => (
              <li key={journey.slug}>
                <Link
                  href={`/admin/tours`}
                  className="flex items-center justify-between rounded border border-[var(--admin-border)] px-4 py-3 transition-colors hover:border-[var(--admin-accent)]"
                >
                  <div className="flex items-center gap-3">
                    <span className="font-sans text-xs text-[var(--admin-muted)]">
                      {i + 1}
                    </span>
                    <span className="font-sans text-sm font-medium text-[var(--admin-text)]">
                      {journey.title}
                    </span>
                  </div>
                  <span className="font-sans text-xs text-[var(--admin-muted)]">
                    {journey.bookings} bookings
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </AdminCard>

        <AdminCard>
          <div className="mb-4 flex items-center justify-between">
            <h2 className="font-sans text-sm font-semibold text-[var(--admin-text)]">
              Recent bookings
            </h2>
            <Link
              href="/admin/bookings"
              className="font-sans text-xs text-[var(--admin-accent)]"
            >
              View all →
            </Link>
          </div>
          <ul className="flex flex-col gap-2">
            {data.recentBookings.map((booking) => (
              <li key={booking.id}>
                <Link
                  href={`/admin/bookings/${booking.id}`}
                  className="flex items-center justify-between rounded px-2 py-2 transition-colors hover:bg-[var(--admin-bg)]"
                >
                  <div>
                    <p className="font-sans text-sm font-medium text-[var(--admin-text)]">
                      {booking.travelerName}
                    </p>
                    <p className="font-sans text-xs text-[var(--admin-muted)]">
                      {booking.tourTitle} · {booking.preferredDates}
                    </p>
                  </div>
                  <StatusBadge status={booking.status} />
                </Link>
              </li>
            ))}
          </ul>
        </AdminCard>

        <AdminCard className="lg:col-span-2">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="font-sans text-sm font-semibold text-[var(--admin-text)]">
              Recent messages
            </h2>
            <Link
              href="/admin/messages"
              className="font-sans text-xs text-[var(--admin-accent)]"
            >
              View all →
            </Link>
          </div>
          <ul className="flex flex-col gap-2">
            {data.recentMessages.map((msg) => (
              <li key={msg.id}>
                <Link
                  href="/admin/messages"
                  className="flex items-center justify-between rounded border border-[var(--admin-border)] px-4 py-3 transition-colors hover:border-[var(--admin-accent)]"
                >
                  <div>
                    <p className="font-sans text-sm font-medium text-[var(--admin-text)]">
                      {msg.subject}
                    </p>
                    <p className="font-sans text-xs text-[var(--admin-muted)]">
                      {msg.name} · {msg.email}
                    </p>
                  </div>
                  <StatusBadge status={msg.status} />
                </Link>
              </li>
            ))}
          </ul>
        </AdminCard>
      </div>
    </>
  );
}