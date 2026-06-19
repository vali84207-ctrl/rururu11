import { SimilarJourneys } from "@/components/tours/detail/SimilarJourneys";
import { StickyBookingCard } from "@/components/tours/detail/StickyBookingCard";
import { TourFAQ } from "@/components/tours/detail/TourFAQ";
import { TourGallery } from "@/components/tours/detail/TourGallery";
import { TourHero } from "@/components/tours/detail/TourHero";
import { TourInclusions } from "@/components/tours/detail/TourInclusions";
import { TourItinerary } from "@/components/tours/detail/TourItinerary";
import { TourQuickSummary } from "@/components/tours/detail/TourQuickSummary";
import { TourReviews } from "@/components/tours/detail/TourReviews";
import { TourRouteMap } from "@/components/tours/detail/TourRouteMap";
import type { TourDetail, TourListItem } from "@/types/tour";

type TourDetailViewProps = {
  tour: TourDetail;
  similarTours: TourListItem[];
};

export function TourDetailView({ tour, similarTours }: TourDetailViewProps) {
  return (
    <>
      <TourHero tour={tour} />
      <TourQuickSummary tour={tour} />

      <div className="mx-auto max-w-[var(--container-wide)] px-5 py-[clamp(3rem,8vw,6rem)] sm:px-8 lg:px-12">
        <div className="grid gap-12 lg:grid-cols-[1fr_300px] lg:gap-16">
          <main className="flex min-w-0 flex-col gap-[clamp(3rem,8vw,5rem)]">
            <TourItinerary days={tour.itinerary} />
            <TourRouteMap stops={tour.routeStops} />
            <TourInclusions
              included={tour.included}
              notIncluded={tour.notIncluded}
            />
            <TourGallery items={tour.gallery} />
            <TourReviews reviews={tour.reviews} />
            <TourFAQ items={tour.faq} />
          </main>

          <StickyBookingCard tour={tour} />
        </div>
      </div>

      <SimilarJourneys tours={similarTours} />
    </>
  );
}