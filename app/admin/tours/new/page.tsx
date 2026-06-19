import { TourForm } from "@/components/admin/tours/TourForm";
import { AdminPageHeader } from "@/components/admin/shared/AdminPageHeader";

export default function AdminNewTourPage() {
  return (
    <>
      <AdminPageHeader
        title="New tour"
        description="Add a new journey to the catalog."
      />
      <TourForm mode="create" />
    </>
  );
}