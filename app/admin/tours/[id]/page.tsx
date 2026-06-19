import { TourActions } from "@/components/admin/tours/TourActions";
import { TourForm } from "@/components/admin/tours/TourForm";
import { AdminPageHeader } from "@/components/admin/shared/AdminPageHeader";
import { StatusBadge } from "@/components/admin/shared/StatusBadge";
import { getTourById } from "@/lib/admin/queries";
import { notFound } from "next/navigation";

type PageProps = {
  params: Promise<{ id: string }>;
};

export default async function AdminEditTourPage({ params }: PageProps) {
  const { id } = await params;
  const tour = await getTourById(id);

  if (!tour) {
    notFound();
  }

  return (
    <>
      <AdminPageHeader
        title={tour.title}
        description={`Last updated ${new Date(tour.updatedAt).toLocaleDateString()}`}
        actions={
          <div className="flex items-center gap-3">
            <StatusBadge status={tour.status} />
            <TourActions tourId={tour.id} status={tour.status} />
          </div>
        }
      />
      <TourForm tour={tour} mode="edit" />
    </>
  );
}