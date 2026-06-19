import { AdminButton } from "@/components/admin/shared/AdminButton";
import { AdminCard } from "@/components/admin/shared/AdminCard";
import { AdminPageHeader } from "@/components/admin/shared/AdminPageHeader";
import { getCountries } from "@/lib/admin/queries";

export default async function AdminCountriesPage() {
  const countries = await getCountries();

  return (
    <>
      <AdminPageHeader
        title="Countries"
        description="Regions you operate in along the corridor."
        actions={<AdminButton variant="secondary">+ Add country</AdminButton>}
      />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {countries.map((country) => (
          <AdminCard key={country.id}>
            <div className="flex items-start justify-between">
              <div>
                <p className="font-sans text-base font-semibold text-[var(--admin-text)]">
                  {country.name}
                </p>
                <p className="mt-1 font-sans text-xs text-[var(--admin-muted)]">
                  {country.region} · {country.code}
                </p>
              </div>
              <span
                className={`rounded px-2 py-0.5 font-sans text-[0.65rem] font-medium uppercase ${
                  country.isActive
                    ? "bg-[#dce8df] text-[#3d5c47]"
                    : "bg-[#ebe4d8] text-[#8a8075]"
                }`}
              >
                {country.isActive ? "Active" : "Inactive"}
              </span>
            </div>
            <p className="mt-4 font-sans text-sm text-[var(--admin-muted)]">
              {country.tourCount} {country.tourCount === 1 ? "tour" : "tours"}
            </p>
          </AdminCard>
        ))}
      </div>
    </>
  );
}