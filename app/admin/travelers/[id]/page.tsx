import { AdminCard } from "@/components/admin/shared/AdminCard";
import { AdminPageHeader } from "@/components/admin/shared/AdminPageHeader";
import { getTravelerById } from "@/lib/admin/queries";
import { notFound } from "next/navigation";

type PageProps = {
  params: Promise<{ id: string }>;
};

export default async function AdminTravelerDetailPage({ params }: PageProps) {
  const { id } = await params;
  const traveler = await getTravelerById(id);

  if (!traveler) {
    notFound();
  }

  return (
    <>
      <AdminPageHeader
        title={traveler.name}
        description={traveler.country}
      />

      <div className="grid max-w-3xl gap-6">
        <AdminCard>
          <h2 className="mb-4 font-sans text-sm font-semibold">Contact</h2>
          <dl className="grid gap-3 sm:grid-cols-2">
            <div>
              <dt className="font-sans text-xs text-[var(--admin-muted)]">Email</dt>
              <dd className="font-sans text-sm">
                <a
                  href={`mailto:${traveler.email}`}
                  className="text-[var(--admin-accent)]"
                >
                  {traveler.email}
                </a>
              </dd>
            </div>
            <div>
              <dt className="font-sans text-xs text-[var(--admin-muted)]">Phone</dt>
              <dd className="font-sans text-sm">{traveler.phone}</dd>
            </div>
          </dl>
        </AdminCard>

        <AdminCard>
          <h2 className="mb-4 font-sans text-sm font-semibold">Interests</h2>
          <div className="flex flex-wrap gap-2">
            {traveler.interests.map((interest) => (
              <span
                key={interest}
                className="rounded bg-[var(--admin-bg)] px-3 py-1 font-sans text-sm text-[var(--admin-text)]"
              >
                {interest}
              </span>
            ))}
          </div>
        </AdminCard>

        <AdminCard>
          <h2 className="mb-4 font-sans text-sm font-semibold">Travel history</h2>
          {traveler.travelHistory.length > 0 ? (
            <ul className="flex flex-col gap-2">
              {traveler.travelHistory.map((trip) => (
                <li
                  key={trip}
                  className="font-sans text-sm text-[var(--admin-muted)]"
                >
                  {trip}
                </li>
              ))}
            </ul>
          ) : (
            <p className="font-sans text-sm text-[var(--admin-muted)]">
              No completed journeys yet.
            </p>
          )}
        </AdminCard>

        {traveler.notes && (
          <AdminCard>
            <h2 className="mb-3 font-sans text-sm font-semibold">Notes</h2>
            <p className="font-sans text-sm leading-relaxed text-[var(--admin-muted)]">
              {traveler.notes}
            </p>
          </AdminCard>
        )}
      </div>
    </>
  );
}