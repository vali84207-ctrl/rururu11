import { AdminCard } from "@/components/admin/shared/AdminCard";
import { AdminPageHeader } from "@/components/admin/shared/AdminPageHeader";
import { getTravelers } from "@/lib/admin/queries";
import Link from "next/link";

export default async function AdminTravelersPage() {
  const travelers = await getTravelers();

  return (
    <>
      <AdminPageHeader
        title="Travelers"
        description="Everyone who has enquired or traveled with you."
      />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {travelers.map((traveler) => (
          <Link key={traveler.id} href={`/admin/travelers/${traveler.id}`}>
            <AdminCard className="h-full transition-colors hover:border-[var(--admin-accent)]">
              <p className="font-sans text-base font-semibold text-[var(--admin-text)]">
                {traveler.name}
              </p>
              <p className="mt-1 font-sans text-sm text-[var(--admin-muted)]">
                {traveler.country}
              </p>
              <p className="mt-3 font-sans text-xs text-[var(--admin-muted)]">
                {traveler.email}
              </p>
              {traveler.interests.length > 0 && (
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {traveler.interests.map((interest) => (
                    <span
                      key={interest}
                      className="rounded bg-[var(--admin-bg)] px-2 py-0.5 font-sans text-[0.65rem] text-[var(--admin-muted)]"
                    >
                      {interest}
                    </span>
                  ))}
                </div>
              )}
            </AdminCard>
          </Link>
        ))}
      </div>
    </>
  );
}