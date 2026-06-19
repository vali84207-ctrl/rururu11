import { AdminButton } from "@/components/admin/shared/AdminButton";
import { AdminCard } from "@/components/admin/shared/AdminCard";
import { AdminPageHeader } from "@/components/admin/shared/AdminPageHeader";
import { getGalleryItems } from "@/lib/admin/queries";

export default async function AdminGalleryPage() {
  const items = await getGalleryItems();

  return (
    <>
      <AdminPageHeader
        title="Gallery"
        description="Images used across tours and stories."
        actions={<AdminButton variant="secondary">+ Upload image</AdminButton>}
      />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {items.map((item) => (
          <AdminCard key={item.id} padding={false} className="overflow-hidden">
            <div className="aspect-[4/3] bg-gradient-to-br from-[#e2d5c0] to-[#c4a97d]" />
            <div className="p-4">
              <p className="font-sans text-sm font-medium text-[var(--admin-text)]">
                {item.title}
              </p>
              <p className="mt-1 font-sans text-xs text-[var(--admin-muted)]">
                {item.tourTitle ?? "Unassigned"}
              </p>
              <p className="mt-2 font-sans text-[0.65rem] text-[var(--admin-muted)]">
                {item.alt}
              </p>
            </div>
          </AdminCard>
        ))}
      </div>

      <p className="mt-6 font-sans text-xs text-[var(--admin-muted)]">
        Connect Supabase Storage to enable image uploads.
      </p>
    </>
  );
}