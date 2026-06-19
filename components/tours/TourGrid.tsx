import { TourCard } from "@/components/tours/TourCard";
import type { Tour } from "@/types";

type TourGridProps = {
  tours: Tour[];
};

export function TourGrid({ tours }: TourGridProps) {
  if (tours.length === 0) {
    return (
      <p className="font-sans text-ink-muted">
        Tour itineraries will appear here once published.
      </p>
    );
  }

  return (
    <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
      {tours.map((tour) => (
        <TourCard key={tour.id} tour={tour} />
      ))}
    </div>
  );
}