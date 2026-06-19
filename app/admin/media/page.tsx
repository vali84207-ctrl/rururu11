import { MediaManager } from "@/components/admin/media/MediaManager";
import { AdminPageHeader } from "@/components/admin/shared/AdminPageHeader";
import { getMediaPageData } from "@/lib/admin/queries";

export default async function AdminMediaPage() {
  const data = await getMediaPageData();

  return (
    <>
      <AdminPageHeader
        title="Upload Media"
        description="Manage local photography stored in public/images. Upload, replace, preview, and delete files without relying on external URLs."
      />

      <MediaManager
        assets={data.assets}
        slots={data.slots}
        resolvedSources={data.resolvedSources}
      />
    </>
  );
}