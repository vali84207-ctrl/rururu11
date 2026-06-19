import { AdminButton } from "@/components/admin/shared/AdminButton";
import { AdminCard } from "@/components/admin/shared/AdminCard";
import { AdminPageHeader } from "@/components/admin/shared/AdminPageHeader";
import { getCalendarEntries } from "@/lib/admin/queries";

export default async function AdminCalendarPage() {
  const entries = await getCalendarEntries();

  const open = entries.filter((e) => !e.isClosed);
  const closed = entries.filter((e) => e.isClosed);

  return (
    <>
      <AdminPageHeader
        title="Calendar"
        description="Departure dates, seat availability, and closed dates."
        actions={
          <AdminButton variant="secondary">+ Add date</AdminButton>
        }
      />

      <div className="mb-6 grid gap-4 sm:grid-cols-3">
        <AdminCard>
          <p className="font-sans text-xs uppercase tracking-wide text-[var(--admin-muted)]">
            Open departures
          </p>
          <p className="mt-1 font-sans text-2xl font-semibold">{open.length}</p>
        </AdminCard>
        <AdminCard>
          <p className="font-sans text-xs uppercase tracking-wide text-[var(--admin-muted)]">
            Fully booked
          </p>
          <p className="mt-1 font-sans text-2xl font-semibold">{closed.length}</p>
        </AdminCard>
        <AdminCard>
          <p className="font-sans text-xs uppercase tracking-wide text-[var(--admin-muted)]">
            Total seats available
          </p>
          <p className="mt-1 font-sans text-2xl font-semibold">
            {open.reduce((sum, e) => sum + e.seatsLeft, 0)}
          </p>
        </AdminCard>
      </div>

      <AdminCard padding={false}>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[640px]">
            <thead>
              <tr className="border-b border-[var(--admin-border)] text-left">
                <th className="px-5 py-3 font-sans text-xs font-medium uppercase tracking-wide text-[var(--admin-muted)]">
                  Date
                </th>
                <th className="px-5 py-3 font-sans text-xs font-medium uppercase tracking-wide text-[var(--admin-muted)]">
                  Tour
                </th>
                <th className="px-5 py-3 font-sans text-xs font-medium uppercase tracking-wide text-[var(--admin-muted)]">
                  Seats left
                </th>
                <th className="px-5 py-3 font-sans text-xs font-medium uppercase tracking-wide text-[var(--admin-muted)]">
                  Status
                </th>
              </tr>
            </thead>
            <tbody>
              {entries.map((entry) => (
                <tr
                  key={entry.id}
                  className="border-b border-[var(--admin-border)] last:border-0"
                >
                  <td className="px-5 py-4 font-sans text-sm font-medium text-[var(--admin-text)]">
                    {new Date(entry.date).toLocaleDateString("en-US", {
                      weekday: "short",
                      month: "long",
                      day: "numeric",
                      year: "numeric",
                    })}
                  </td>
                  <td className="px-5 py-4 font-sans text-sm text-[var(--admin-muted)]">
                    {entry.tourTitle}
                  </td>
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-3">
                      <span className="font-sans text-sm font-medium">
                        {entry.seatsLeft} / {entry.seatsTotal}
                      </span>
                      <div className="h-1.5 w-20 overflow-hidden rounded-full bg-[var(--admin-bg)]">
                        <div
                          className="h-full rounded-full bg-[var(--admin-accent)]"
                          style={{
                            width: `${(entry.seatsLeft / entry.seatsTotal) * 100}%`,
                          }}
                        />
                      </div>
                    </div>
                  </td>
                  <td className="px-5 py-4">
                    <span
                      className={`font-sans text-xs font-medium uppercase ${
                        entry.isClosed
                          ? "text-[var(--admin-danger)]"
                          : "text-[var(--admin-success)]"
                      }`}
                    >
                      {entry.isClosed ? "Closed" : "Open"}
                    </span>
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