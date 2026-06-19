import { AdminButton } from "@/components/admin/shared/AdminButton";
import { AdminCard } from "@/components/admin/shared/AdminCard";
import { AdminPageHeader } from "@/components/admin/shared/AdminPageHeader";
import { StatusBadge } from "@/components/admin/shared/StatusBadge";
import { getTours } from "@/lib/admin/queries";
import Link from "next/link";

export default async function AdminToursPage() {
  const tours = await getTours();

  return (
    <>
      <AdminPageHeader
        title="Tours"
        description="Create, edit, and publish journeys."
        actions={<AdminButton href="/admin/tours/new">+ New tour</AdminButton>}
      />

      <AdminCard padding={false}>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[640px]">
            <thead>
              <tr className="border-b border-[var(--admin-border)] text-left">
                <th className="px-5 py-3 font-sans text-xs font-medium uppercase tracking-wide text-[var(--admin-muted)]">
                  Tour
                </th>
                <th className="px-5 py-3 font-sans text-xs font-medium uppercase tracking-wide text-[var(--admin-muted)]">
                  Countries
                </th>
                <th className="px-5 py-3 font-sans text-xs font-medium uppercase tracking-wide text-[var(--admin-muted)]">
                  Duration
                </th>
                <th className="px-5 py-3 font-sans text-xs font-medium uppercase tracking-wide text-[var(--admin-muted)]">
                  Price
                </th>
                <th className="px-5 py-3 font-sans text-xs font-medium uppercase tracking-wide text-[var(--admin-muted)]">
                  Status
                </th>
                <th className="px-5 py-3 font-sans text-xs font-medium uppercase tracking-wide text-[var(--admin-muted)]">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody>
              {tours.map((tour) => (
                <tr
                  key={tour.id}
                  className="border-b border-[var(--admin-border)] last:border-0"
                >
                  <td className="px-5 py-4">
                    <Link
                      href={`/admin/tours/${tour.id}`}
                      className="font-sans text-sm font-medium text-[var(--admin-text)] hover:text-[var(--admin-accent)]"
                    >
                      {tour.title}
                    </Link>
                    <p className="font-sans text-xs text-[var(--admin-muted)]">
                      /{tour.slug}
                    </p>
                  </td>
                  <td className="px-5 py-4 font-sans text-sm text-[var(--admin-muted)]">
                    {tour.countries.join(", ")}
                  </td>
                  <td className="px-5 py-4 font-sans text-sm text-[var(--admin-muted)]">
                    {tour.durationDays}d
                  </td>
                  <td className="px-5 py-4 font-sans text-sm font-medium text-[var(--admin-text)]">
                    {tour.priceDisplay}
                  </td>
                  <td className="px-5 py-4">
                    <StatusBadge status={tour.status} />
                  </td>
                  <td className="px-5 py-4">
                    <div className="flex gap-2">
                      <AdminButton
                        href={`/admin/tours/${tour.id}`}
                        variant="ghost"
                      >
                        Edit
                      </AdminButton>
                      {tour.status === "published" && (
                        <AdminButton
                          href={`/tours/${tour.slug}`}
                          variant="ghost"
                        >
                          View
                        </AdminButton>
                      )}
                    </div>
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